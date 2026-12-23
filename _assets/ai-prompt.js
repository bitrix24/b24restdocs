(function () {
    'use strict';

    // Prompt for an AI agent.
    // On the home page, the header button opens a window with the starter prompt;
    // on method pages, a collapsed block with a prompt for that method is added.
    // The site works as an SPA, so the page is checked again after every address change.

    // Where to send the "prompt copied" event. Empty string disables sending.
    var TELEMETRY_ENDPOINT = '';

    var LANG = 'en';

    var T = {
        base: 'https://apidocs.bitrix24.com',
        startPrompt: [
            'Help me get started with Bitrix24 via the REST API.',
            'Ask me one question at a time and do not move on to the next step until I answer.',
            'First, check whether you can run commands and access the network in this environment. If you cannot, tell me right away and suggest where to continue: in an agent that works with a terminal and files, such as Codex or Claude Code. Then ask me what I want to do.',
            '1. Documentation: connect the MCP server following https://apidocs.bitrix24.com/ai-tools/mcp.html — I allow you to add it to the settings. If this requires restarting the session, tell me. If you cannot connect it, read https://apidocs.bitrix24.com/llms.txt.',
            '2. Working rules: https://apidocs.bitrix24.com/ai-tools/agent-rules.html — follow them.',
            '3. Access: using https://apidocs.bitrix24.com/first-steps/access-to-rest-api.html, explain what is needed for the REST API and ask what I have. Using the "How to Choose a Tool" table at https://apidocs.bitrix24.com/local-integrations/, decide whether an inbound webhook is enough for my task or an application is needed, and explain why. Choose permissions for my task using https://apidocs.bitrix24.com/api-reference/scopes/permissions.html. If a webhook fits, walk me through creating it; if an application is needed, walk me through creating the application. Take the steps in the Bitrix24 interface from the documentation, not from memory. Keep in mind that a webhook works with the permissions of the user who created it: ask which account I am creating it under.',
            '4. If we chose a webhook, I will put it in the B24_WEBHOOK environment variable. Ask which is more convenient for me: system settings or the command line, and show that method for my OS. Do not ask me to paste the address into the chat. If you still cannot see the variable after that, tell me whether the session needs to be restarted.',
            '5. If you are a suitable agent but lack permissions to run commands or access the network, tell me which command or settings option changes that.',
            '6. Check the connection with the profile and scope methods: tell me which user you are working as and which permissions are missing for my task. Then suggest the first step.'
        ].join('\n'),
        methodPrompt: function (method, url) {
            return [
                'Help me work with the Bitrix24 method ' + method + ': ' + url,
                'If the documentation MCP server and access to Bitrix24 are not set up yet, first go through the steps of the prompt at https://apidocs.bitrix24.com/first-steps/#ai-prompt with me.',
                'Follow the rules at https://apidocs.bitrix24.com/ai-tools/agent-rules.html. Take the method description from the documentation, not from memory.'
            ].join('\n');
        },
        copy: 'Copy',
        copyPrompt: 'Copy prompt',
        close: 'Close',
        title: 'Prompt for an AI agent',
        modalLead: 'Copy the prompt and paste it into an AI agent that can run commands, such as Codex or Claude Code. ' +
            'The agent will connect the documentation MCP server, help you get access to the REST API, and check the connection.',
        methodLead: 'Copy the prompt and paste it into an AI agent so it can help you work with this method.'
    };

    var START_PROMPT = T.startPrompt;

    function methodPrompt(method, url) {
        return T.methodPrompt(method, url);
    }

    var CHECK_INTERVAL = 400;
    var ROOT_CLASS = 'b24-ai-prompt';
    var lastPath = null;
    var retries = 0;

    // ------------------------------------------------------------------- pages

    function isHome() {
        var path = window.location.pathname.replace(/index\.html$/, '');
        return path === '/' || path === '';
    }

    // The method name is the last dotted identifier in H1.
    // Placeholder segments such as [type] are allowed for template pages.
    function methodOnPage() {
        if (window.location.pathname.indexOf('/api-reference/') === -1) {
            return null;
        }
        var heading = document.querySelector('.dc-doc-page__body h1, main h1, h1');
        if (!heading) {
            return null;
        }
        var matches = heading.textContent.match(/[a-z][a-z0-9_]*(?:\.(?:[a-z0-9_]+|<[^>\s]+>|\[[^\]\s]+\]))+/gi);
        if (!matches) {
            return null;
        }
        var candidate = matches[matches.length - 1];
        if (/\.(md|html|json|php|js)$/i.test(candidate)) {
            return null;
        }
        if (candidate === candidate.toUpperCase() || /^BX24\./i.test(candidate)) {
            return null; // events and BX24.js methods
        }
        return candidate;
    }

    function pageUrl() {
        return window.location.origin + window.location.pathname;
    }

    // ------------------------------------------------------------------ markup

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) {
            node.className = className;
        }
        if (text !== undefined && text !== null) {
            node.textContent = text;
        }
        return node;
    }

    // Copy icon, the same as in the site's code blocks.
    var COPY_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" class="yfm-code-icon yfm-clipboard-icon" aria-hidden="true">' +
        '<path fill="currentColor" d="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z"></path>' +
        '<path class="' + ROOT_CLASS + '__check" stroke="currentColor" fill="transparent" stroke-width="1.5" d="M9.5 13l3 3l5 -5" visibility="hidden"></path></svg>';

    // Copy button with the same classes as the button in code blocks.
    function copyIcon(text, kind) {
        var floating = el('div', 'yfm-code-floating');
        var button = el('button', 'g-button g-button_view_flat g-button_size_m g-button_pin_round-round g-md-viewer-code-button yfm-code-button ' + ROOT_CLASS + '__copy');
        button.type = 'button';
        button.title = T.copy;
        button.setAttribute('aria-label', T.copyPrompt);
        button.innerHTML = '<span class="g-button__icon"><span class="g-button__icon-inner">' + COPY_ICON + '</span></span>';
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            copyText(text).then(function () {
                var check = button.querySelector('.' + ROOT_CLASS + '__check');
                if (check) {
                    check.setAttribute('visibility', 'visible');
                    setTimeout(function () { check.setAttribute('visibility', 'hidden'); }, 1500);
                }
                track(kind);
            });
        });
        floating.appendChild(button);
        return floating;
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise(function (resolve, reject) {
            var area = document.createElement('textarea');
            area.value = text;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            try {
                document.execCommand('copy') ? resolve() : reject();
            } catch (e) {
                reject(e);
            } finally {
                document.body.removeChild(area);
            }
        });
    }

    // Same markup as documentation code blocks, so the style matches.
    // The only difference: lines wrap and the height is limited, because the prompt is long.
    function promptBlock(text, kind) {
        var box = el('div', 'yfm-code-floating-container ' + ROOT_CLASS + '__box');
        var pre = el('pre');
        pre.appendChild(el('code', 'hljs text', text));
        box.appendChild(pre);
        box.appendChild(copyIcon(text, kind));
        return box;
    }

    // Window with the starter prompt, opened by the button on the home page.
    function openModal() {
        closeModal();
        var overlay = el('div', ROOT_CLASS + '-modal');
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        var dialog = el('div', ROOT_CLASS + '-modal__dialog');
        var body = el('div', 'yfm ' + ROOT_CLASS + '-modal__body');
        var close = el('button', ROOT_CLASS + '-modal__close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', T.close);
        close.addEventListener('click', closeModal);
        dialog.appendChild(close);
        body.appendChild(el('h2', null, T.title));
        body.appendChild(el('p', null, T.modalLead));
        body.appendChild(promptBlock(START_PROMPT, 'start'));
        dialog.appendChild(body);
        overlay.appendChild(dialog);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) { closeModal(); } });
        document.addEventListener('keydown', onEsc);
        document.body.appendChild(overlay);
        close.focus();
    }

    function closeModal() {
        var node = document.querySelector('.' + ROOT_CLASS + '-modal');
        if (node && node.parentNode) {
            node.parentNode.removeChild(node);
        }
        document.removeEventListener('keydown', onEsc);
    }

    function onEsc(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    }

    // The home page button is a regular link to /first-steps/#ai-prompt (index.yaml).
    // The script intercepts the click and shows the window; without the script the link opens the section.
    document.addEventListener('click', function (e) {
        var link = e.target.closest ? e.target.closest('a[href*="#ai-prompt"]') : null;
        if (!link || !isHome() || !link.closest('.pc-header-block')) {
            return;
        }
        e.preventDefault();
        openModal();
    }, true);

    function methodBlock(method) {
        var text = methodPrompt(method, pageUrl());
        var details = el('details', 'yfm-cut yfm-cut-highlight ' + ROOT_CLASS + ' ' + ROOT_CLASS + '_method');
        details.setAttribute('data-method', method);
        details.appendChild(el('summary', 'yfm-cut-title', T.title));
        var content = el('div', 'yfm-cut-content');
        content.appendChild(el('p', null, T.methodLead));
        content.appendChild(promptBlock(text, 'method'));
        details.appendChild(content);
        return details;
    }

    // ------------------------------------------------------------------- mount

    function existing() {
        return document.querySelector('.' + ROOT_CLASS);
    }

    function remove() {
        var node = existing();
        if (node && node.parentNode) {
            node.parentNode.removeChild(node);
        }
    }

    // Position on a method page: after the introduction, before the first H2
    // ("Method Parameters"). If there is no H2, right after H1.
    function methodAnchor() {
        var body = document.querySelector('.dc-doc-page__body') || document.querySelector('main');
        if (!body) {
            return null;
        }
        var h2 = body.querySelector('h2');
        if (h2) {
            return { parent: h2.parentNode, before: h2 };
        }
        var h1 = body.querySelector('h1');
        if (h1) {
            return { parent: h1.parentNode, before: h1.nextSibling };
        }
        return null;
    }

    function mountMethod(method) {
        var node = existing();
        if (node && node.getAttribute('data-method') === method) {
            return true;
        }
        remove();
        var anchor = methodAnchor();
        if (!anchor) {
            return false;
        }
        anchor.parent.insertBefore(methodBlock(method), anchor.before);
        return true;
    }

    // -------------------------------------------------------------- telemetry

    function track(kind) {
        if (!TELEMETRY_ENDPOINT) {
            return;
        }
        // Do not send if Do Not Track is enabled in the browser.
        if (navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes' || window.doNotTrack === '1') {
            return;
        }
        var payload = JSON.stringify({
            event: 'prompt_copy',
            site: LANG,
            kind: kind,
            method: kind === 'method' ? methodOnPage() : null,
            page: window.location.pathname,
            ts: new Date().toISOString()
        });
        try {
            if (navigator.sendBeacon) {
                navigator.sendBeacon(TELEMETRY_ENDPOINT, new Blob([payload], { type: 'text/plain' }));
            } else {
                fetch(TELEMETRY_ENDPOINT, { method: 'POST', body: payload, keepalive: true, headers: { 'Content-Type': 'text/plain' } });
            }
        } catch (e) {
            // telemetry must never break the page
        }
    }

    // ------------------------------------------------------------------ styles

    function injectStyles() {
        if (document.getElementById(ROOT_CLASS + '-style')) {
            return;
        }
        var css = [
            // Gray background only for the collapsed block; when open it blends with the prompt field.
            '.' + ROOT_CLASS + '_method{margin:24px 0}',
            '.' + ROOT_CLASS + '_method[open]{background:transparent;box-shadow:none}',
            '.yfm .' + ROOT_CLASS + '__box pre code,.' + ROOT_CLASS + '__box pre code{white-space:pre-wrap !important;word-break:break-word;overflow-wrap:anywhere;max-height:320px;overflow:auto}',
            '.' + ROOT_CLASS + '__box{margin-bottom:0}',
            '.' + ROOT_CLASS + '-modal{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.45)}',
            '.' + ROOT_CLASS + '-modal__dialog{position:relative;box-sizing:border-box;width:100%;max-width:760px;max-height:90vh;overflow:auto;padding:24px 32px 32px;border-radius:16px;background:var(--g-color-base-float,#fff);box-shadow:0 8px 32px rgba(0,0,0,.2)}',
            '.' + ROOT_CLASS + '-modal__body h2{margin-top:0;padding-right:32px}',
            // Dark theme colors are defined only inside .dc-doc-page, and the home page window is outside it.
            '.g-root_theme_dark .' + ROOT_CLASS + '-modal__body{--yfm-color-text:var(--g-color-text-primary);--yfm-color-code-background:var(--g-color-base-misc-light)}',
            '.g-root_theme_dark .' + ROOT_CLASS + '-modal__body pre code{color:var(--g-color-text-primary)}',
            '.' + ROOT_CLASS + '-modal__close{position:absolute;top:12px;right:12px;width:32px;height:32px;border:none;border-radius:8px;background:transparent;color:var(--g-color-text-primary,#000);font-size:24px;line-height:32px;cursor:pointer}',
            '.' + ROOT_CLASS + '-modal__close:hover{background:var(--g-color-base-simple-hover,rgba(0,0,0,.05))}',
            '@media (max-width:768px){.' + ROOT_CLASS + '-modal__dialog{padding:20px 16px 16px}}'
        ].join('\n');
        var style = el('style');
        style.id = ROOT_CLASS + '-style';
        style.textContent = css;
        document.head.appendChild(style);
    }

    // ------------------------------------------------------------------- loop

    function tick() {
        var path = window.location.pathname;
        if (path !== lastPath) {
            lastPath = path;
            retries = 5;
            remove();
        }

        var method = isHome() ? null : methodOnPage();
        var done = method ? mountMethod(method) : false;

        if (done) {
            retries = 0;
            return;
        }
        if (retries > 0) {
            retries--;
        }
    }

    function start() {
        injectStyles();
        tick();
        setInterval(tick, CHECK_INTERVAL);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();

(function () {
  "use strict";

  var chat = document.getElementById("mockChat");
  var channelLabel = document.getElementById("mockChannel");
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".cmd-btn"));
  if (!chat || !buttons.length) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var RESPONSES = {
    help: {
      channel: "help",
      userText: "What can you do?",
      botAuthor: "HexBot",
      bodyHTML: "Here's everything I can do in this server:",
      embedHTML:
        "<strong>Commands</strong>" +
        "<span class='embed-row'><span>/ticket</span><span>Open a support ticket</span></span>" +
        "<span class='embed-row'><span>/log</span><span>See the latest server activity</span></span>" +
        "<span class='embed-row'><span>/setup</span><span>Configure the bot (mods)</span></span>" +
        "<span class='embed-row'><span>/rank</span><span>Your level &amp; XP</span></span>"
    },
    ticket: {
      channel: "support",
      userText: "I need help with my order",
      botAuthor: "HexBot",
      bodyHTML: "Got it — I've opened a private ticket for you.",
      embedHTML:
        "<strong>Ticket #0142 created</strong>" +
        "<span>A moderator will be with you shortly. Everything you write here stays between you and the team.</span>"

    },
    log: {
      channel: "mod-log",
      userText: "What happened in the server last night?",
      botAuthor: "HexBot",
      bodyHTML: "Here's tonight's activity — all in one place:",
      embedHTML:
        "<span class='embed-row'><span>21:04</span><span>2 members joined</span></span>" +
        "<span class='embed-row'><span>21:31</span><span>Message deleted in #general</span></span>" +
        "<span class='embed-row'><span>22:12</span><span>1 raid attempt stopped · 3 accounts timed out</span></span>" +
        "<span class='embed-row'><span>22:40</span><span>Role given: Moderator</span></span>"
    },
    setup: {
      channel: "bot-setup",
      userText: "Set up the bot for our server",
      botAuthor: "HexBot",
      bodyHTML: "Done. I created everything your server needs:",
      embedHTML:
        "<span class='embed-row'><span>✓</span><span>#ticket-support channel</span></span>" +
        "<span class='embed-row'><span>✓</span><span>#mod-log (mods only)</span></span>" +
        "<span class='embed-row'><span>✓</span><span>Auto-moderation &amp; anti-raid limits ON</span></span>" +
        "<span class='embed-row'><span>✓</span><span>Welcome message in #welcome</span></span>"
    }
  };

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function userMessage(text, timeLabel) {
    var wrap = document.createElement("div");
    wrap.className = "msg";
    wrap.innerHTML =
      "<div class='msg-avatar msg-avatar-user' aria-hidden='true'>you</div>" +
      "<div><div class='msg-head'><span class='msg-author user'>you</span>" +
      "<span class='msg-time'>" + timeLabel + "</span></div>" +
      "<p class='msg-body'>" + escapeHtml(text) + "</p></div>";
    return wrap;
  }

  function botMessage(data, timeLabel) {
    var wrap = document.createElement("div");
    wrap.className = "msg";
    wrap.innerHTML =
      "<div class='msg-avatar msg-avatar-bot' aria-hidden='true'>H</div>" +
      "<div><div class='msg-head'><span class='msg-author bot'>" + escapeHtml(data.botAuthor) + "</span>" +
      "<span class='msg-time'>BOT · " + timeLabel + "</span></div>" +
      "<p class='msg-body'>" + data.bodyHTML + "</p>" +
      (data.embedHTML ? "<div class='msg-embed'>" + data.embedHTML + "</div>" : "") +
      "</div>";
    return wrap;
  }

  function render(command) {
    var data = RESPONSES[command];
    if (!data) return;
    chat.innerHTML = "";
    if (channelLabel) channelLabel.textContent = data.channel;

    chat.appendChild(userMessage("/" + command + " " + (command === "help" ? "" : "").trim() || "/" + command, "Today at 21:03"));
    // Show the command the visitor "typed"
    var firstBody = chat.querySelector(".msg-body");
    if (firstBody) firstBody.textContent = "/" + command + (data.userText ? " — “" + data.userText + "”" : "");

    function showBot() {
      chat.appendChild(botMessage(data, "Today at 21:03"));
    }

    if (reduceMotion) {
      showBot();
      return;
    }

    var typing = document.createElement("div");
    typing.className = "typing";
    typing.setAttribute("aria-hidden", "true");
    typing.innerHTML = "<span class='typing-dots'><i></i><i></i><i></i></span> HexBot is typing…";
    chat.appendChild(typing);
    window.setTimeout(function () {
      typing.remove();
      showBot();
    }, 650);
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      render(btn.getAttribute("data-command"));
    });
  });

  render("help");
})();

/* Header shadow once the page is scrolled */
(function () {
  var header = document.querySelector(".site-header");
  if (!header) return;
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* Mobile menu */
(function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("mobileNav");
  if (!toggle || !nav) return;
  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 720) setOpen(false);
  });
})();

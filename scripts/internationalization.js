const internationalizations = {
  "zh-CN": {
    "settings/title": "设置",
    "settings/dim_in_dark_mode/title": "动态调整壁纸亮度",
    "settings/dim_in_dark_mode/description": "在暗色模式下略微降低壁纸亮度。",
    "settings/lock_focus_on_lupa/title": "优先聚焦露帕",
    "settings/lock_focus_on_lupa/description": "调整壁纸以优先将露帕置于视觉焦点。",
    "settings/lock_focus_on_calendar/title": "强制日历可见",
    "settings/lock_focus_on_calendar/description": "调整壁纸以始终将日历置于可见范围。覆盖「优先聚焦露帕」选项。",
    "settings/about/title": "关于此网站…",
    "settings/about/description": "关于本网站 / 此系列日历 / 露帕。",

    "about/title": "关于",
    "about/calendar_artwork/title": "此日历系列由 @모냐미 Monyami 原创",
    "about/calendar_artwork/description": "您可以在 X 上关注 @모냐미 Monyami ！",
    "about/calendar_source/title": "原始日历图片从 Pixiv 上下载",
    "about/calendar_source/description": "您可以通过相同方式自行下载源文件",
    "about/site_owner/title": "本站由 @茉莉司汀 搭建",
    "about/site_owner/description": "本站不跟踪您或收集任何数据。本站源代码在 GitHub 上开放。",

    "help/prompt/past": "2027 年正在路上 ฅ(≧ω≦)ฅ",
    "help/prompt/future": "2027 年已经过完了哦 ฅ(≧ω≦)ฅ",
    "help/calendar_range/title": "此日历面向 2027 制作",
    "help/calendar_range/suggestion": "您可以点击按钮加载随机月份体验！",
  },
};

function translate_website() {
  translate_to = (target_language) => {
    const elements = document.querySelectorAll("[i18n-id]");
    for (const element of elements) element.textContent = internationalizations[target_language][element.getAttribute("i18n-id")];
    return (document.documentElement.lang = target_language);
  };

  for (const language of navigator.languages) {
    if (language.includes("zh-CN") || language.includes("zh-Hans")) return translate_to("zh-CN");
    else if (language.includes("en")) return "en-US";
  }
}

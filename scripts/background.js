function change_background(current_year, current_month) {
  function adjust_background(element, image_height, image_width, focus_position_x, focus_position_y) {
    if (window.innerHeight / window.innerWidth > image_height / image_width) {
      element.style.backgroundSize = "auto 100%";
      element.style.backgroundPositionX = focus_position_x;
    } else {
      element.style.backgroundSize = "100% auto";
      element.style.backgroundPositionY = focus_position_y;
    }
  }

  if (current_year !== 2027) {
    document.body.style.backgroundImage = `url("resources/blank.jpeg")`;
    adjust_background(document.body, 1000, 2000, "38.20%", "center");
    return `Use blank background as current year is not 2027.`;
  }

  // Background images are named with format "0x - LongMonthFormat.jpeg".
  const background_image_index = String(current_month).padStart(2, "0");
  const current_month_long_name = Intl.DateTimeFormat("en-US", { month: "long" }).format(new Date(2027, current_month - 1, 1));
  document.body.style.backgroundImage = `url("resources/calendar/2027/${background_image_index} ${current_month_long_name}.jpeg")`;

  const calendar_position_x = { 1: "right", 2: "left", 3: "right", 4: "right", 5: "right", 6: "right", 7: "left", 8: "right", 9: "left", 10: "left", 11: "right", 12: "left" };
  const calendar_position_y = { 1: "top", 2: "top", 3: "top", 4: "bottom", 5: "top", 6: "bottom", 7: "bottom", 8: "bottom", 9: "top", 10: "top", 11: "bottom", 12: "top" };
  const lupa_position_x = { 1: "center", 2: "61.80%", 3: "38.20%", 4: "center", 5: "38.20%", 6: "center", 7: "61.80%", 8: "38.20%", 9: "center", 10: "61.80%", 11: "38.20%", 12: "61.80%" };
  const lupa_position_y = { 1: "61.80%", 2: "38.20%", 3: "center", 4: "38.20%", 5: "38.20%", 6: "61.80%", 7: "61.80%", 8: "38.20%", 9: "bottom", 10: "38.20%", 11: "bottom", 12: "38.20%" };

  const keep_lupa_visible = localStorage.getItem("keep_lupa_visible") === "true";
  const keep_calendar_visible = localStorage.getItem("keep_calendar_visible") === "true";
  const use_lupa_for_position_x = !keep_calendar_visible && (keep_lupa_visible || window.innerHeight / window.innerWidth > (1.618 * 1080) / 1920);
  const use_lupa_for_position_y = !keep_calendar_visible && (keep_lupa_visible || window.innerHeight / window.innerWidth < 0.382);

  const focus_position_x = (use_lupa_for_position_x ? lupa_position_x : calendar_position_x)[current_month];
  const focus_position_y = (use_lupa_for_position_y ? lupa_position_y : calendar_position_y)[current_month];
  adjust_background(document.body, 1080, 1920, focus_position_x, focus_position_y);
  return `Set background using calendar image for ${current_month_long_name}.`;
}

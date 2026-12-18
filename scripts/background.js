function setup_background(current_year, current_month) {
  if (current_year !== 2027) {
    if (current_year < 2027) alert("2027 has not come yet ฅ(≧ω≦)ฅ");
    else if (current_year > 2027) alert("2027 has been past already ฅ(≧ω≦)ฅ");

    document.body.style.backgroundImage = `url("resources/blank.png")`;
    return `Use blank background as current year is not 2027.`;
  }

  const background_image = String(current_month).padStart(2, "0") + ".png";
  document.body.style.backgroundImage = `url("resources/calendar/2027/${background_image}")`;

  const calendar_position_x = { 1: "right", 2: "left", 3: "right", 4: "right", 5: "right", 6: "right", 7: "left", 8: "right", 9: "left", 10: "left", 11: "right", 12: "left" };
  const calendar_position_y = { 1: "top", 2: "top", 3: "top", 4: "bottom", 5: "top", 6: "bottom", 7: "bottom", 8: "bottom", 9: "top", 10: "top", 11: "bottom", 12: "top" };
  const lupa_position_x = { 1: "center", 2: "61.80%", 3: "38.20%", 4: "center", 5: "38.20%", 6: "center", 7: "61.80%", 8: "38.20%", 9: "center", 10: "61.80%", 11: "38.20%", 12: "61.80%" };
  const lupa_position_y = { 1: "61.80%", 2: "38.20%", 3: "center", 4: "38.20%", 5: "38.20%", 6: "61.80%", 7: "61.80%", 8: "38.20%", 9: "bottom", 10: "38.20%", 11: "bottom", 12: "38.20%" };

  if (window.innerHeight / window.innerWidth > 1080 / 1920) {
    document.body.style.backgroundSize = "auto 100%";
    document.body.style.backgroundPositionX = (window.innerHeight / window.innerWidth < 1 ? calendar_position_x : lupa_position_x)[current_month];
  } else {
    document.body.style.backgroundSize = "100% auto";
    document.body.style.backgroundPositionY = (window.innerHeight / window.innerWidth > 0.618 ? calendar_position_y : lupa_position_y)[current_month];
  }

  return `Set background using calendar image: ${background_image}.`;
}


const snowEnabled = !window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (snowEnabled) {

  // Create snow on the ground
  const ground = document.createElement("div");
  ground.className = "snow-ground";
  document.body.appendChild(ground);

  let snowHeight = 0;
  const maxHeight = 15;

  // Gradually accumulate snow
  const accumulate = setInterval(() => {
    snowHeight += 1;
    ground.style.height = snowHeight + "px";

    if (snowHeight >= maxHeight) {
      clearInterval(accumulate);
    }
  }, 3000);

  // Falling snowflakes
  function createSnowflake() {
    const snow = document.createElement("div");
    snow.className = "snowflake";
    // 雪花大小：2-6px
    const size = Math.random() * 4 + 2;
    snow.style.width = size + "px";
    snow.style.height = size + "px";
    // 随机水平位置
    snow.style.left = Math.random() * 100 + "vw";
    // 下落速度：8-16秒
    const duration = Math.random() * 8 + 8;
    snow.style.animationDuration = duration + "s";
    // 半透明白色
    snow.style.opacity = Math.random() * 0.5 + 0.4;
    // 轻微模糊
    snow.style.filter = `blur(${Math.random()}px)`;

    document.body.appendChild(snow);

    setTimeout(() => snow.remove(), duration * 1000);
  }

  setInterval(createSnowflake, 100);
}

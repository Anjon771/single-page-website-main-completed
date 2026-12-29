{
  // Days until the next October 31
  const n = new Date(), today = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  let h = new Date(n.getFullYear(), 9, 31);
  if (h < today) h = new Date(n.getFullYear() + 1, 9, 31);
  const d = Math.round((h - today) / 864e5);
  document.getElementById("days").textContent = d || "Tonight!";
  document.getElementById("dayw").textContent = d ? (d === 1 ? "night until Halloween" : "nights until Halloween") : "Happy Halloween";

  const fates = [
    ["cane", "Treat! A candy cane, still wrapped."], ["boo", "Trick! A ghost followed you home."],
    ["toffee", "Treat! Toffee. Mind your teeth."], ["ball", "Trick! The crystal ball already knew you'd tap."],
    ["broom", "Trick! You have to sweep the porch."], ["pumpkin", "Treat! A pumpkin that laughs at your jokes."]];
  let last = -1;
  document.getElementById("knock").onclick = () => {
    let i; do i = Math.floor(Math.random() * fates.length); while (i === last);
    last = i;
    document.getElementById("door").src = `img/${fates[i][0]}.webp`;
    document.getElementById("fate").textContent = fates[i][1];
  };
}

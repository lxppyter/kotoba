export function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  const v = speechSynthesis.getVoices().find((v) => /^en[-_](US|GB)/.test(v.lang));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}

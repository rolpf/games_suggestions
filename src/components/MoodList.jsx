import Mood from "./Mood.jsx";

function MoodList() {
  return (
    <div className="flex">
      <Mood mood="happy" />
      <Mood mood="cheerful" />
      <Mood mood="chill" />
      <Mood mood="flirty" />
      <Mood mood="nostalgic" />
      <Mood mood="sad" />
      <Mood mood="anxious" />
      <Mood mood="optimistic" />
      <Mood mood="calm" />
      <Mood mood="silly" />
      <Mood mood="curious" />
      <Mood mood="focus" />
    </div>
  );
}

export default MoodList;

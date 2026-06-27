function Game({ game }) {
  return (
    <div className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 m-2 border border-blue-500 hover:border-transparent rounded-full">
      <p>{game}</p>
    </div>
  );
}

export default Game;

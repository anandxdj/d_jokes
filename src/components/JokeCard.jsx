const JokeCard = ({ data, loading }) => {
  if (loading) {
    return <div className="loader">Fetching vibes...</div>;
  }

  if (!data) return null;

  return (
    <div className="card">
      <span className="card-type">Joke</span>
      <p className="content">"{data.content}"</p>
      {data.id && (
        <p className="meta">Joke ID: #{data.id}</p>
      )}
    </div>
  );
};

export default JokeCard;

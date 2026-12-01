import { useState } from 'react';

function Score() {
    const [runs, setRuns] = useState(0);
    const [wickets, setWickets] = useState(0);

    function addRuns(value) {
        setRuns((currentRuns) => currentRuns + value);
    }

    function addWicket() {
        setWickets((currentWickets) => Math.min(currentWickets + 1, 10));
    }

    return (
        <section>
            <h2>Display Score</h2>
            <h2>Runs: {runs}</h2>
            <h2>Wickets: {wickets}</h2>

            {[0, 1, 2, 3, 4, 5, 6].map((value) => (
                <button key={value} type="button" onClick={() => addRuns(value)}>
                    {value}
                </button>
            ))}
            <button type="button" onClick={addWicket} disabled={wickets === 10}>
                Wicket
            </button>
        </section>
    );
}

export default Score;
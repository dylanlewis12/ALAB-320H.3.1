import Score from './Score.jsx';

export default function Learner({bio, name, scores}) {
    let scoreList = scores.map((score, i) => <Score key={i} {...score}/>)

    return (
        <div>
            <h2>{name}</h2>
            <p>{bio}</p>
            <ul>{scoreList}</ul>
        </div>
    );
}
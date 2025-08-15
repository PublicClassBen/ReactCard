import { useMemo } from 'react';
import './Card.css';
const getRotationDegree = () => {
    return (Math.random() * 60) - 30;
}
const Card = ({image, code}) => {
    const rotation = useMemo(() => getRotationDegree(), []);
    return (
        <img
            className='Card'
            style={{
                transform: `rotate(${rotation}deg)`
            }}
            src={image}
            alt={code}
        />
    )
}
export default Card;
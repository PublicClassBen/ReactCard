import { useState, useEffect } from "react";
import './CardSection.css';
import Card from "./Card";

const CardSection = ({ cardData}) => {
    const [cards, setCards] = useState([]);

    useEffect(() => {
            if (!cardData?.success || !cardData.cards?.length) return;
            setCards(prev => [...prev, cardData.cards[0]]);
    }, [cardData]);

    return (
        <div className="CardSection">
            <div className="CardSection-Cards">
                {cards.map((card) => (
                    <Card key={card.code} image={card.image} code={card.code}/>
                ))}
            </div>
        </div>
    );
};


export default CardSection;
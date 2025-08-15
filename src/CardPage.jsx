import { useEffect, useRef, useState } from "react";
import CardSection from "./CardSection";
import HeaderSection from "./HeaderSection";
import './CardPage.css';
import ErrorMessage from "./ErrorMessage";

const CardPage = () => {
    const CardInfo = useRef({
        "success": true,
        "deck_id": "-1",
        "shuffled": true,
        "remaining": -1
    });
    const abortController = useRef(null);
    const [loadingDraw, setLoadingDraw] = useState(false);
    const [loadingShuffle, setLoadingShuffle] = useState(false);
    const [drawnCard, setDrawnCard] = useState(null);
    const [error, setError] = useState(null);
    const [deckId, setDeckId] = useState(null);
    const GimmeCardClickHandler = () =>{
        if (loadingDraw || loadingShuffle) return;
                setLoadingDraw(true);
        if(abortController.current)
            abortController.current.abort();
        const controller = new AbortController();
        abortController.current = controller;

        fetch(`https://deckofcardsapi.com/api/deck/${CardInfo.current.deck_id}/draw/?count=1`, {signal: controller.signal})
        .then((data) => data.json())
        .then((cardRequestResult) => {
            setDrawnCard(cardRequestResult);
            if(!cardRequestResult?.success){
                setError({
                    title: 'Deck Empty!',
                    message: 'No more cards available in the deck. Please refresh to get more cards.'
                });
            } 
        })
        .catch((e) => { if (e.name !== 'AbortError') setError('Unable to draw a card.'); })
        .finally(() => { setLoadingDraw(false); abortController.current = null; });
    };
    const shuffleDeck = () => {
        if (loadingDraw || loadingShuffle) return;
            setLoadingShuffle(true);
        fetch('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1')
        .then((data) => data.json())
        .then((newCardInformation) => {
            CardInfo.current = newCardInformation;
            setDeckId(newCardInformation.deck_id);
            console.log(newCardInformation);
            setError(null);
            setDrawnCard(null);
        })
        .catch(() => setError({
            title:'Connection Error',
            message: 'Deck of cards not created. Try again.'
        }))
        .finally(() => setLoadingShuffle(false));
    }
    useEffect(() => {
        console.log('running');
        shuffleDeck();
        setError(null);
        setDrawnCard(null);
    }, []);
    const buttonsDisabled = loadingDraw || loadingShuffle || CardInfo.current.deck_id === "-1";

    return (
        <div className="CardPage">
            <HeaderSection  newCardHandler={GimmeCardClickHandler} shuffleDeckHandler={shuffleDeck} disabled={buttonsDisabled}/>
            {error && <ErrorMessage title={error.title} message={error.message}/>}
            <CardSection key={deckId} cardData={drawnCard}/>
        </div>
    )
}

export default CardPage;
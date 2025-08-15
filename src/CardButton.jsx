import './CardButton.css';
const CardButton = ({title = 'GIMME CARD!', clickHandler, disabled}) => {
    return (
        <button onClick={clickHandler} className='CardButton' disabled={disabled}>{title}</button>
    )
}
export default CardButton;
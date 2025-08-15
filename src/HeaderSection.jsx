import CardButton from './CardButton';
import './HeaderSection.css';
const HeaderSection = ({newCardHandler, shuffleDeckHandler, disabled}) => {
    return (
        <div className='HeaderSection'>
            <CardButton clickHandler={newCardHandler} disabled={disabled}/>
            <CardButton title={'Shuffle Deck'} clickHandler={shuffleDeckHandler} disabled={disabled}/>
        </div>
    )
}
export default HeaderSection;
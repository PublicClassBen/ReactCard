import './ErrorMessage.css';

const ErrorMessage = ({title, message}) => {
    if(!message)
        return null;
    return(
        <div className='ErrorMessage'>
            <h4 className='ErrorMessage-Title'>{title}</h4>
            <p className='ErrorMessage-Message'>{message}</p>
        </div>
    )
}

export default ErrorMessage;
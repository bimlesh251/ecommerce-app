interface ErrorMessageProps {
    message: string
}



function ErrorMessage({message} : ErrorMessageProps){
    return (
        <div className="rounded-lg bg-red-100 p4 text-red-100">
            {message}

        </div>

    )
}

export default ErrorMessage
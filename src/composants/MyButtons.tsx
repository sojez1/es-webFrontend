
type buttonProps = {
    label:string,
    type?: "submit" | "reset" | "button",
    btnStyle?: string,  // for css or bootstrap design
    onBtnClicked?: ()=>void
}

export default function MyButtons({label, type="button", btnStyle="btn btn-primary btn-sm", onBtnClicked}:buttonProps) {

  return (    
    <button
        type={type}
        onClick={onBtnClicked}
        className={btnStyle}        
    >{label}</button>
    
  )
}

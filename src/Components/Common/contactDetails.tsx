interface ContactDetailsProps{
     mobile?: string,
     email?:string,
     showValue:boolean
}

export const ContactDetails = ({ mobile, email, showValue }: ContactDetailsProps) => {
     const maskValue = (val?: string) =>
          val
               ? val
                    .split("")
                    .map((ch, i) =>
                         i < 2 || i > val.length - 3 ? ch : "*"
                    )
                    .join("")
               : undefined;

     if(email) return <span> {showValue ? email : maskValue(email)} </span>
     if(mobile) return <span> {showValue ? mobile : maskValue(mobile)} </span>
};
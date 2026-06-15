import { Link } from "react-router-dom"

interface CandidateNameProps {
     candidateName: string,
     candidateId: string | number
}
const CandidateName = ({ candidateName, candidateId }: CandidateNameProps) => {
     return(
          <Link target="_blank" to={`/candidates/${candidateId}`} className="text-decoration-none text-primary fw-semibold">{candidateName}</Link>
     )
}
export default CandidateName
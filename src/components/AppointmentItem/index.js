import {format} from 'date-fns'
import "./index.css"

const AppointmentItem=props=>{
    const {appointmentDetails,toggleStar,deleteAppointment}=props
    const{id,title,date,isStarred}=appointmentDetails
    const starImageUrl=isStarred ?'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

     const formattedDate = date
    ? format(new Date(date), 'dd MMMM yyyy, EEEE')
    : ''

    const onClickStar = () => {
    toggleStar(id)
  }
  const onClickDelete=()=>{
    deleteAppointment(id)
  }
    return(
        <li className='appointment-item'>
            <div className='appointment-header'>
                <div>
                    <h1 className='appointment-title'>
                        {title}
                    </h1>
                     <p className="appointment-date">Date: {formattedDate}</p>
                </div>
                <div>
                    <button type="button" className="star-button" onClick={onClickStar}>
                        <img src={starImageUrl} alt="star" className="star-image"/>
                    </button>
                    <button type="button" data-testid="delete" className="delete-button" onClick={onClickDelete}>
                        <img src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png" alt="delete" className="delete-img"/>
                    </button>

                </div>
                
            </div>
        </li>
    )
}
export default AppointmentItem
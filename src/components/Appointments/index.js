import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import AppointmentItem from '../AppointmentItem'
import './index.css'

class Appointments extends Component{
    state={
        title:'',date:'',appointmentsList:[],isFilterActive:false
    }

    onChangeTitle=e=>{
        this.setState({
            title:e.target.value
        })
    }
    onChangeDate=e=>{
        this.setState({
            date:e.target.value
        })
    }

    addAppointment=e=>{
        e.preventDefault()

        const{title,date}=this.state
        if(title.trim()===''|| date.trim()===''){
            return
        }
        const newAppointment={
            id:uuidv4(),
            title,date,isStarred:false
        }
        this.setState(prevState=>({
            appointmentsList:[...prevState.appointmentsList,newAppointment],title:'',date:''}))
    }

    toggleFilter=()=>{
        this.setState(prevState=>({
            isFilterActive:!prevState.isFilterActive
        }))
    }
   toggleStar = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(each =>
        each.id === id
          ? {...each, isStarred: !each.isStarred}
          : each,
      ),
    }))
  }
  deleteAppointment=(id)=>{
    this.setState(prevState=>({
        appointmentsList:prevState.appointmentsList.filter(eachApp=>eachApp.id!==id)
    }))
  }
    render(){
        const{title,date,appointmentsList,isFilterActive}=this.state
        const filterData=isFilterActive?appointmentsList.filter(eachItem=>eachItem.isStarred):appointmentsList
        return(
            <div className='app-container'>
                <div className='appointments-container'>
                    <div className='top-section'>
                        <form className='form-container' onSubmit={this.addAppointment}>
                            <h1 className='heading'>Add Appointment</h1>
                            <label htmlFor='title'>TITLE</label>
                            <input id="title" type="text"placeholder='Title' value={title}
                            onChange={this.onChangeTitle}
                            className='input'/>
                            <label htmlFor='date'>DATE</label>
                            <input type='date' id='date' value={date} onChange={this.onChangeDate} className='input'/>
                            <button className='add-button' type='submit'>Add</button>
                        </form>
                          <img src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png" alt="appointments"className="appointments-image"/>
                    </div>
                    <hr/>
                    
                   <div className='appointments-header'>
                    <h1 className='appointments-heading'>
                        Appointments
                    </h1>
                     <button type="button" className={isFilterActive? 'starred-button active': 'starred-button'}onClick={this.toggleFilter}>Starred</button>
                   </div>

                   <ul className='appointments-list'>
                    {filterData.map(eachItem=>(
                        <AppointmentItem key={eachItem.id} appointmentDetails={eachItem}  toggleStar={this.toggleStar} deleteAppointment={this.deleteAppointment}/>
                    ))}
                    
                   </ul>
                </div>
            </div>
        )
    }

}
export default Appointments
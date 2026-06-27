📅 Appointments App

A responsive Appointments App built with React.js that helps users organize and manage their appointments efficiently. The application allows users to add appointments, mark important appointments as starred, filter starred appointments, and manage their schedule through a clean and intuitive interface.
🚀 Features
Add new appointments with a title and date.
Display all appointments in a structured list.
Mark appointments as Starred or Unstarred.
Filter and display only starred appointments.
Switch back to display all appointments.
Delete appointments (Custom Feature).
Display formatted appointment dates using the date-fns library.
Responsive design for Mobile, Tablet, Laptop, and Desktop devices.

🛠️ Technologies Used
React.js
JavaScript (ES6+)
CSS3
UUID
date-fns

#project structure
src/
│
├── components/
│   ├── Appointments/
│   │   ├── index.js
│   │   └── index.css
│   │
│   └── AppointmentItem/
│       ├── index.js
│       └── index.css
│
├── App.js
└── App.css

⚙️ Functionality

➕ Add Appointment
Enter an appointment title.
Select a date using the date picker.
Click the Add button to create a new appointment.
The title and date input fields are cleared after adding the appointment.


⭐ Star Appointment
Click the Star icon to mark an appointment as important.
Click the star again to remove it from starred appointments.

🔍 Starred Filter
Click the Starred button to display only starred appointments.
Click it again to display all appointments.

🗑 Delete Appointment (Custom Feature)
Delete any appointment by clicking the delete button.
📅 Formatted Date

The application displays appointment dates in a user-friendly format using date-fns.

Example:

20 July 2021, Tuesday

🎯 React Concepts Used
Class Components
State Management
Controlled Components
Event Handling
Conditional Rendering
List Rendering using map()
Filtering using filter()
Updating Arrays using map()
Component Communication with Props
Responsive Design
UUID for unique IDs
Date Formatting with date-fns

🔮 Future Enhancements
Edit existing appointments
Search appointments
Appointment reminders
Calendar view
Local Storage support
Backend integration
User authentication
Appointment categories
Drag-and-drop scheduling
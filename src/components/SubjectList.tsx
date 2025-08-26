import  { Component } from 'react'

export default class SubjectList extends Component {
    render() {
      const subjects = ["Toán", "Lý", "Hóa", "Sinh", "Sử", "Địa"];
    return (
      <>
        <h2 style={{textAlign: "center"}}>Danh sách môn học</h2>
        <ul style={{padding: "0 30%"}}>
          {subjects.map((subject) => (
            <li style={{ listStyleType: "none", backgroundColor: "#e0f7fa", color: "black", borderRadius: "5px", padding: "8px", marginTop: "8px", textAlign: "center"}}>{subject}</li>
          ))}
        </ul>
      </>
    )
  }
}

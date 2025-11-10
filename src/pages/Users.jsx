import React, { useState } from 'react'
import { useUsers } from '../contexts/UserContext'
import ModalConfirm from '../components/ModalConfirm'

export default function Users(){
  const { users, addUser, updateUser, deleteUser } = useUsers()
  const [form, setForm] = useState({ name:'', email:'', password:'' })
  const [editing, setEditing] = useState(null)
  const [confirm, setConfirm] = useState(null)

  const submit = e => {
    e.preventDefault()
    if(editing) { updateUser(editing, form); setEditing(null) } 
    else addUser(form)
    setForm({ name:'', email:'', password:'' })
  }

  return (
    <div>
      <h3>Users</h3>
      <form onSubmit={submit} className="mb-3">
        <input className="form-control mb-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
        <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
        <input className="form-control mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})}/>
        <button className="btn btn-primary">{editing ? 'Save' : 'Add'}</button>
      </form>

      <table className="table">
        <thead><tr><th>Name</th><th>Email</th><th>Actions</th></tr></thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button className="btn btn-sm btn-outline-secondary me-2" onClick={()=>{ setEditing(u.id); setForm({ name:u.name, email:u.email, password:u.password })}}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={()=>setConfirm(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {confirm && (
        <ModalConfirm
          title="Delete user?"
          body="Are you sure you want to delete this user?"
          onCancel={()=>setConfirm(null)}
          onConfirm={()=>{ deleteUser(confirm); setConfirm(null) }}
        />
      )}
    </div>
  )
}

import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../store/store'
import { useData } from '../store/zustand'
import { useAtom, useSetAtom } from 'jotai'
import { dataAtom, jotaiDelete, selectAtom } from '../store/jotai'
import { reduxDelete } from '../store/redux'
import { Button } from '@mui/material'
import AddDialog from './AddDialog'
import EditDialog from './EditDialog'

export default function Home() {

    let {redux} = useSelector((store:RootState) => store.dataList)
    let dispatch = useDispatch()
    let {zustand, zustandDelete, search, setSearch} = useData()
    let [jotai] = useAtom(dataAtom)
    let [select,setSelect] = useAtom(selectAtom)
    let deleteJotai = useSetAtom(jotaiDelete)

    let [open, setOpen] = useState(false)
    let [editOpen, setEditOpen] = useState<any>(false)

    const mix = redux.map((item) => {
        const zustandItem = zustand.find((z) => z.id === item.id)
        const jotaiItam = jotai.find((j) => j.id === item.id)

        return {...item, ...zustandItem, ...jotaiItam}

    })

    const filteredMix = mix.filter((el:any) => {
    const matchSearch = el.name.toLowerCase().includes(search.toLowerCase().trim())

    const matchSelect = select === 'all' ? true : select === 'active' ? el.status === true : el.status === false

    return matchSearch && matchSelect
    
  })

    const handleDelete = (id:number) => {
        zustandDelete(id)
        dispatch(reduxDelete(id))
        deleteJotai(id)
    }

  return (
    <>
    <div style={{display: 'flex', justifyContent: 'center', gap: '50px', padding: '30px'}}>
    <input type="text" onChange={(e) => setSearch(e.target.value)} placeholder='Search...'/>
    <select onChange={(e) => setSelect(e.target.value)}>
      <option value="all">All</option>
      <option value="active">Active</option>
      <option value="inactive">Inactive</option>
    </select>
    <Button variant='contained' onClick={()=> setOpen(true)}>Add User</Button>
    </div>
    <div style={{display: 'flex', justifyContent: 'center', padding: '30px', gap: '50px'}}>
        {filteredMix.map((user) => {
            return <div key={user.id} style={{border: '1px solid white', padding: '40px', borderRadius: '20px'}}>
                <h2>{user.name}</h2>
                <h4>{user.age}</h4>
                <h3>{user.email}</h3>
                <h3>{user.adress}</h3>
                <p>{user.status ? 'Active' : 'Inactive'}</p>
                <Button onClick={()=> handleDelete(user.id)}>Delete</Button>
                <Button onClick={()=> setEditOpen(user)}>Edit</Button>
            </div>
        })}
    </div>

    <AddDialog open={open} setOpen={setOpen}/>
    {editOpen && <EditDialog open={editOpen} setOpen={setEditOpen} user={editOpen}/>}

    </>
  )
}

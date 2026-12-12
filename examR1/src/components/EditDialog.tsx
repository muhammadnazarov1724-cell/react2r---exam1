import React from 'react'
import { useData } from '../store/zustand'
import { useDispatch } from 'react-redux'
import { useSetAtom } from 'jotai'
import { jotaiEdit } from '../store/jotai'
import { useForm } from 'react-hook-form'
import { Button, DialogActions, DialogContent, DialogTitle, Drawer } from '@mui/material'
import { reduxEdit } from '../store/redux'


export default function EditDialog({open,setOpen,user}:any) {

    let {zustandEdit} = useData()
    let dispatch = useDispatch()
    let editJotai = useSetAtom(jotaiEdit)

    const {
        register, 
        handleSubmit,
    } = useForm({
        values: {
            name: user?.name ?? '',
            email: user?.email ?? '',
            age: user?.age ?? '',
            adress: user?.adress ?? '',
            status: user?.status ?? '',
        }
    })

    function editUser (data:any) {
        console.log(data);
        
        if (user?.id)
        zustandEdit({id:user.id,email:data.email,name:data.name})
        // dispatch(reduxEdit({id:user.id,age:data.age}))
        // editJotai({id:user.id, adress:data.adress,status:data.status})

        setOpen(false)
    }
  return (
    <Drawer open={open}>

        <DialogTitle style={{color: 'black'}}>Add User</DialogTitle>

        <DialogContent>
            <form onSubmit={(handleSubmit(editUser))}>

                <input type="text" placeholder='Name...' {...register('name')} />
                <input type="email" placeholder='Email...' {...register('email')} />
                <input type="number" placeholder='Age...' {...register('age')} />
                <input type="adress" placeholder='Adress...' {...register('adress')} />
                <select {...register('status')}>
                    <option value="true">Active</option>
                    <option value="false">Incative</option>
                </select>

                <DialogActions>
                    <Button type='submit'>Add</Button>
                    <Button type='button' onClick={()=> setOpen(false)}>Close</Button>
                </DialogActions>

            </form>

        </DialogContent>

    </Drawer>
  )
}

import React from 'react'
import { useData } from '../store/zustand'
import { useDispatch } from 'react-redux'
import { useSetAtom } from 'jotai'
import { jotaiAdd } from '../store/jotai'
import { useForm } from 'react-hook-form'
import { Button, DialogActions, DialogContent, DialogTitle, Drawer } from '@mui/material'
import { reduxAdd } from '../store/redux'

export default function AddDialog({open, setOpen}: any) {

    let {zustandAdd} = useData()
    let dispatch = useDispatch()
    let addJotai = useSetAtom(jotaiAdd)

    const {
        register,
        handleSubmit,
        reset,
    } = useForm({
        defaultValues: {
            name: '',
            email: '',
            age: '',
            adress: '',
            status: 'false'
        }
    })

    function addUser (data: any) {
        zustandAdd(data)
        dispatch(reduxAdd(data))
        addJotai(data)

        setOpen(false)
        reset()
    } 

  return (
    <Drawer open={open}>

        <DialogTitle style={{color: 'black'}}>Add User</DialogTitle>

        <DialogContent>
            <form onSubmit={(handleSubmit(addUser))}>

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

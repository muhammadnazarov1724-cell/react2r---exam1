import { atom } from 'jotai'

export let dataAtom = atom([
    {
        id: 1,
        adress: 'Dushanbe',
        status: true
    },
    {
        id: 2,
        adress: 'Yovon',
        status: false
    }
])

export let jotaiDelete = atom(null, (get,set,id) => {
    set(dataAtom, get(dataAtom).filter((el) => el.id != id))
})

export let jotaiAdd = atom(null, (get,set,user:any) => {
    set(dataAtom, [...get(dataAtom),user])
})

export let jotaiEdit = atom(null, (get,set,user:any) => {
    set(dataAtom, get(dataAtom).map((el) => el.id === user.id ? user : el))
})

export let selectAtom = atom<string>('all')
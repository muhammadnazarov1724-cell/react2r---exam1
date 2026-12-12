import { create } from 'zustand'

export let useData = create((set:any) => ({
    zustand: [
        {
            id: 1,
            name: 'Muhammad',
            email: 'muhammad@gmail.com'
        },
       {
            id: 2,
            name: 'Tolib',
            email: 'tolib@gmail.com'
        },
    ],

     search: '',

    zustandDelete: (id:number) => set((state:any) => ({zustand: state.zustand.filter((el:any) => el.id != id)})),
    zustandAdd: (user:any) => set((state:any) => ({zustand: [...state.zustand,user]})),
    zustandEdit: (update: any) => set((state: any) => ({zustand: state.zustand.map((el:any) => el.id == update.id ? update : el)})),
    setSearch: (search:string) => set({search})

}))
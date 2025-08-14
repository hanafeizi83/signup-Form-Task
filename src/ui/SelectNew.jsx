import { Combobox, ComboboxButton, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react'
import clsx from 'clsx'
import { useState } from 'react'
import { JurisdictionItems } from '../data/JurisdictionItemData'
import { IoCheckmarkCircle, IoChevronDownCircleOutline } from 'react-icons/io5'
import { FaCheck } from "react-icons/fa";


// export default function SelectNew({ formik, name }) {
//     const [query, setQuery] = useState('')
//     const [selected, setSelected] = useState(JurisdictionItems[1])

//     const filteredPeople =
//         query === ''
//             ? JurisdictionItems
//             : JurisdictionItems.filter((item) => {
//                 return item.label.toLowerCase().includes(query.toLowerCase())
//             })

//     return (
//         <div className="w-52">
//             <Combobox value={selected} onChange={(value) => setSelected(value)} onClose={() => setQuery('')} __demoMode>
//                 <div className="relative">
//                     <ComboboxInput
//                         className={clsx(
//                             'w-full rounded-lg border-none bg-secondary-100 py-1.5 pr-8 pl-3 text-sm/6 text-secondary-900',
//                             'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/25'
//                         )}
//                         displayValue={(item) => item?.label}
//                         // onChange={}
//                         // {...formik.getFieldProps(name)}
//                         onChange={(event) => setQuery(event.target.value)}
//                     />
//                     <ComboboxButton className="group absolute inset-y-0 right-0 px-2.5">
//                         <IoChevronDownCircleOutline className="size-4 fill-secondary-700 group-data-hover:fill-white" />
//                     </ComboboxButton>
//                 </div>

//                 <ComboboxOptions
//                     anchor="bottom"
//                     transition
//                     className={clsx(
//                         'w-(--input-width) rounded-xl border border-secondary-100 shadow-sm shadow-secondary-300 bg-white p-1 [--anchor-gap:--spacing(1)] empty:invisible',
//                         'transition duration-100 ease-in data-leave:data-closed:opacity-0'
//                     )}
//                 >
//                     {filteredPeople.map((item) => (
//                         <ComboboxOption
//                             key={item.id}
//                             value={item.value}
//                             className="group flex cursor-default items-center font-bold text-secondary-500 hover:text-secondary-800 rounded-lg px-1 py-1.5 select-none data-focus:bg-white/10"
//                         >
//                             <IoCheckmarkCircle className="invisible size-4 fill-white group-data-selected:visible" />
//                             <div className="text-sm/6 ">{item.label}</div>
//                         </ComboboxOption>
//                     ))}
//                 </ComboboxOptions>
//             </Combobox>
//         </div>
//     )
// }

const people = [
    { id: 1, name: 'Tom Cook' },
    { id: 2, name: 'Wade Cooper' },
    { id: 3, name: 'Tanya Fox' },
    { id: 4, name: 'Arlene Mccoy' },
    { id: 5, name: 'Devon Webb' },
]
export default function SelectNew({ formik, name }) {
    const [query, setQuery] = useState(formik.values[name])
    const [selected, setSelected] = useState(JurisdictionItems[1])

    const filteredJurisdiction =
        query === ''
            ? JurisdictionItems
            : JurisdictionItems.filter((jurisdicaiton) => {
                return jurisdicaiton.label.toLowerCase().includes(query.toLowerCase())
            })

    return (
        <div className="mx-auto w-52">
            <Combobox value={selected} onChange={(value) => setSelected(value)} onClose={() => setQuery('')}>
                <div className="relative">
                    <ComboboxInput
                        className={clsx(
                            'w-full rounded-lg border-none bg-secondary-100 py-1.5 pr-8 pl-3 text-sm/6 text-secondary-800',
                            'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/25'
                        )}
                        displayValue={(jurisdicaiton) => jurisdicaiton?.label}
                        onChange={(event) => formik.setFieldValue(name, e.target.value)}

                    />
                    <ComboboxButton className="group absolute inset-y-0 right-0 px-2.5">
                        <IoChevronDownCircleOutline className="size-4 fill-primary-700 group-data-hover:fill-white" />
                    </ComboboxButton>
                </div>

                <ComboboxOptions
                    anchor="bottom"
                    transition
                    className={clsx(
                        'w-(--input-width) rounded-xl border border-white/5 bg-white p-1 [--anchor-gap:--spacing(1)] empty:invisible',
                        'transition duration-100 ease-in data-leave:data-closed:opacity-0'
                    )}
                >
                    {filteredJurisdiction.map((person) => (
                        <ComboboxOption
                            key={person.id}
                            value={person}
                            className="group flex cursor-default items-center gap-2 rounded-lg px-3 py-1.5 select-none data-focus:bg-white/10"
                        >
                            <FaCheck className="invisible size-3 fill-primary-900 group-data-selected:visible" />
                            <div className="text-sm/6 text-secondary-500 hover:text-secondary-900">{person.label}</div>
                        </ComboboxOption>
                    ))}
                </ComboboxOptions>
            </Combobox>
        </div>
    )
}
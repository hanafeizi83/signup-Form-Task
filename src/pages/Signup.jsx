import React from 'react'
import Input from '../ui/Input'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import PasswordInput from '../ui/PasswordInput';
import { countries } from '../data/countriesCode';
import CheckboxInput from '../ui/CheckboxInput';
import Button from '../ui/Button';
import SelectCountry from '../ui/SelectCountry'
import { Link } from 'react-router-dom';
import Select from '../ui/Select';
import videoDark from '../../public/vidoe/gif-dark.mp4'
import videoLight from '../../public/vidoe/gif-light.mp4'
import { useDarkMode } from '../context/DarkModeProvider';
import useSignup from '../feature/auth/signup/useSignup';
import Loading from '../ui/Loading';


const initialValues = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    terms: false,
    disclaimer: false,
    phoneNumber: '',
    countryCode: '',
    countryName: '',
    jurisdiction: ''
}

const validationSchema = Yup.object({
    firstName: Yup.string().required('Please enter your first name'),
    lastName: Yup.string().required('Please enter your last name'),
    email: Yup.string().email('Invalid email address').required('Please enter your email'),
    password: Yup.string().min(8, 'Password must be at least 8 characters long').required('password is required'),
    terms: Yup
        .boolean()
        .oneOf([true], 'You must agree to the T&Cs'),
    disclaimer: Yup
        .boolean()
        .oneOf([true], 'You must agree to the Disclamer'),
    phoneNumber: Yup.string()
        .required('Please enter your phone number')
        .matches(/^\d+$/, 'Phone number can only contain digits')
        .matches(/^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/, 'Invalid phone number format'),
    countryName: Yup.string().required('Please select your country'),
    countryCode: Yup.string().required(''),
    jurisdiction: Yup.string().required('Please select jurisdiction')
})

function Signup() {
    const { signup, isLoading } = useSignup();
    const {isDarkMode}=useDarkMode();
    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: values => {
            signup(values)
            console.log(values);
            
        }
    });

    return (
        <div className='grid lg:grid-cols-[1fr_35rem] grid-cols-[1fr] mx-auto max-w-md lg:max-w-screen-xl'>
            <div className='container flex flex-col items-center justify-center'>
                <h1 className='font-bold text-secondary-900 text-4xl text-center'>Sign Up</h1>
                <p className='text-secondary-900 font-bold text-sm text-center mb-4'>Welcome to the Fortuna Markets</p>
                <form className='grid grid-cols-12 gap-8 gap-y-4' onSubmit={formik.handleSubmit}>
                    <Input
                        label='First Name'
                        formik={formik}
                        name='firstName'
                        placeholder='First Name'
                        containerClassName='lg:col-span-6 col-span-12'
                    />
                    <Input
                        label='Last Name'
                        formik={formik}
                        name='lastName'
                        placeholder='Last Name'
                        containerClassName='lg:col-span-6 col-span-12'
                    />
                    <Input
                        label='Email'
                        formik={formik}
                        name='email'
                        placeholder='Email'
                        containerClassName='lg:col-span-6 col-span-12'
                    />
                    <div className='lg:col-span-6 col-span-12'>
                        <label htmlFor='countryName' className='label'>Country</label>
                        <SelectCountry
                            formik={formik}
                            name='countryName'
                            options={countries}
                            variant='name'
                            placeholder='Select ...'
                        />
                    </div>
                    <div className='col-span-12 gap-4'>
                        <label htmlFor='countryCode' className='label'>
                            Phone Number
                        </label>
                        <div className="grid grid-cols-12 gap-4">
                            <SelectCountry
                                formik={formik}
                                name='countryCode'
                                options={countries}
                                variant='phone'
                                placeholder='+1'
                                className='col-span-5 lg:col-span-3'
                            />
                            <Input
                                formik={formik}
                                name='phoneNumber'
                                placeholder='PhoneNumber'
                                containerClassName='col-span-7 lg:col-span-9'
                            />
                        </div>
                    </div>
                    <Select
                        formik={formik}
                        name='jurisdiction'
                        label='Jurisdiction'
                        containerClassName='col-span-12'
                    />
                    {/* <SelectNew
                        formik={formik}
                        name='jurisdiction'
                    /> */}
                    <PasswordInput
                        name='password'
                        label='Password'
                        formik={formik}
                        placeholder='Password'
                    />
                    <CheckboxInput
                        name='disclaimer'
                        formik={formik}
                        label='I have read and agree to the RISK DISCLAIMER'
                        containerClassName='col-span-12'
                    />
                    <CheckboxInput
                        name='terms'
                        formik={formik}
                        label='I have read and agree to the T&Cs'
                        containerClassName='col-span-12'
                    />
                    <Button className='col-span-12'>
                        {
                            isLoading ? <Loading /> : 'Sign Up'
                        }

                    </Button>
                    <p className='text-secondary-500 text-sm col-span-12'>* Restricted Regions: Fortuna Markets Limited does not provide services for the residents of certain countries, such as the USA, UAE, Turkey, Israel, North Korea.</p>
                    <p className='text-secondary-500 text-sm text-center space-x-2 col-span-12 mb-2'>
                        <span>Already have an account?</span>
                        <Link to='/signin' className='text-secondary-800 font-bold hover:underline'>Sign in</Link>
                    </p>
                </form>
            </div>
            <video
                muted
                loop
                preload="auto"
                autoPlay
                playsInline
                className='lg:flex hidden'
            >
                <source src={isDarkMode ? videoDark: videoLight} type="video/mp4" />
            </video>
        </div>
    )
}

export default Signup

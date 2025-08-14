import { useFormik } from 'formik';
import React from 'react'
import Input from '../../../ui/Input';
import PasswordInput from '../../../ui/PasswordInput';
import * as Yup from 'yup'
import Button from '../../../ui/Button';
import { Link } from 'react-router-dom';
import useEmailSignin from './useEmailSignin'
import Loading from '../../../ui/Loading';

const initialValues = {
    email: '',
    password: '',
}

const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email address').required('Please enter your email'),
    password: Yup.string().min(8, 'Password must be at least 8 characters long').required('password is required'),
})

function SigninWithEmail() {
    const { isLoading, emailSignin } = useEmailSignin();
    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: values => {
            emailSignin(values)
        }
    });
    return (
        <form className='grid grid-cols-12 gap-8 gap-y-4 w-full animate-fade ' onSubmit={formik.handleSubmit}>
            <Input
                label='Email'
                formik={formik}
                name='email'
                placeholder='Email'
                containerClassName='col-span-12'
            />
            <PasswordInput
                name='password'
                label='Password'
                formik={formik}
                placeholder='Password'
            />
            <div className='col-span-12 flex justify-end'>
                <Link to='/forgot-password' className='text-primary-800 text-[.9rem] hover:underline'>Forgot password?</Link>
            </div>
            <Button className='col-span-12'>
                {isLoading ? <Loading /> : 'Sign In with Email'}
            </Button>
            <p className='text-secondary-500 text-[.9rem] text-center space-x-1 col-span-12 mb-2'>
                <span> Don't have an account yet?</span>
                <Link to='/signup' className='text-secondary-800 font-bold hover:underline'>Sign Up</Link>
            </p>
        </form>
    )
}

export default SigninWithEmail

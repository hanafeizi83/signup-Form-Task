import React from 'react'
import { useFormik } from 'formik';
import Input from '../../../ui/Input';
import PasswordInput from '../../../ui/PasswordInput';
import { countries } from '../../../data/countriesCode';
import * as Yup from 'yup'
import Button from '../../../ui/Button';
import { Link } from 'react-router-dom';
import SelectCountry from '../../../ui/SelectCountry';
import usePhoneSignin from './usePhoneSignin';
import Loading from '../../../ui/Loading';

const initialValues = {
  phoneNumber: '',
  countryCode: '',
  password: '',
}

const validationSchema = Yup.object({
  phoneNumber: Yup.string()
    .required('Please enter your phone number')
    .matches(/^\d+$/, 'Phone number can only contain digits')
    .matches(/^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/, 'Invalid phone number format'),
  countryCode: Yup.string().required(''),
  password: Yup.string().min(8, 'Password must be at least 8 characters long').required('password is required'),
})
function SigninWithPhone() {
  const { phoneSignin, isLoading } = usePhoneSignin();
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: values => {
      phoneSignin(values)
      console.log(values);

    }
  });
  return (
    <form className='grid grid-cols-12 gap-8 gap-y-4 w-full self-end animate-fade' onSubmit={formik.handleSubmit}>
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
            className='col-span-4'
          />
          <Input
            formik={formik}
            name='phoneNumber'
            placeholder='PhoneNumber'
            containerClassName='col-span-8'
          />
        </div>
      </div>
      <PasswordInput
        name='password'
        label='Password'
        formik={formik}
        placeholder='Password'
      />
      <div className='col-span-12 flex justify-end'>
        <Link to='/forgot-password' className='text-primary-800 text-[.9rem] hover:underline'>Forgot password?</Link>
      </div>
      <Button
        type='submit'
        className='col-span-12'>
        {isLoading ? <Loading /> : 'Sign In with Phone'}
      </Button>
      <p className='text-secondary-500 text-[.9rem] text-center space-x-1 col-span-12 mb-2'>
        <span> Don't have an account yet?</span>
        <Link to='/signup' className='text-secondary-800 font-bold hover:underline'>Sign Up</Link>
      </p>
    </form>
  )
}

export default SigninWithPhone

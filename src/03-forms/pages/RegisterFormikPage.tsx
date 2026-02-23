import { Form, Formik } from 'formik';
import { MyTextInput } from '../components';
import * as Yup from 'yup';
import '../styles/styles.css';

export const RegisterFormikPage = () => {
  return (
    <div>
      <Formik
        initialValues={{
          name: '',
          email: '',
          password1: '',
          password2: '',
        }}
        onSubmit={(values) => {
          console.log(values);
        }}
        validationSchema={Yup.object({
          name: Yup.string()
            .min(2, 'Must be 2 character at least')
            .max(15, 'Must be 15 characters top')
            .required('Required'),
          email: Yup.string()
            .email('Invalid email address')
            .required('Required'),
          password1: Yup.string()
            .min(6, 'Password must be at least 8 characters long')
            .required('Required'),
          password2: Yup.string()
            .oneOf([Yup.ref('password1')], 'Password must match')
            .required('Required'),
        })}
      >
        {({ handleReset }) => (
          <Form>
            <h1>Register Formik Page</h1>

            <MyTextInput label='Name' name='name' placeholder='Name' />

            <MyTextInput
              label='Email Address'
              name='email'
              placeholder='john@mail.com'
              type='email'
            />

            <MyTextInput
              label='Password'
              name='password1'
              placeholder='Password'
              type='password'
            />
            <MyTextInput
              label='Confirm Password'
              name='password2'
              placeholder='Confirm Password'
              type='password'
            />

            <button type='submit'>Create</button>
            <button type='button' onClick={handleReset}>
              Reset
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

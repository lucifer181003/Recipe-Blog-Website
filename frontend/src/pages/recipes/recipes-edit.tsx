import { mdiChartTimelineVariant, mdiUpload } from '@mdi/js'
import Head from 'next/head'
import React, { ReactElement, useEffect, useState } from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import dayjs from "dayjs";

import CardBox from '../../components/CardBox'
import LayoutAuthenticated from '../../layouts/Authenticated'
import SectionMain from '../../components/SectionMain'
import SectionTitleLineWithButton from '../../components/SectionTitleLineWithButton'
import { getPageTitle } from '../../config'

import { Field, Form, Formik } from 'formik'
import FormField from '../../components/FormField'
import BaseDivider from '../../components/BaseDivider'
import BaseButtons from '../../components/BaseButtons'
import BaseButton from '../../components/BaseButton'
import FormCheckRadio from '../../components/FormCheckRadio'
import FormCheckRadioGroup from '../../components/FormCheckRadioGroup'
import { SelectField } from "../../components/SelectField";
import { SelectFieldMany } from "../../components/SelectFieldMany";
import { SwitchField } from '../../components/SwitchField'
import {RichTextField} from "../../components/RichTextField";

import { update, fetch } from '../../stores/recipes/recipesSlice'
import { useAppDispatch, useAppSelector } from '../../stores/hooks'
import { useRouter } from 'next/router'
import dataFormatter from '../../helpers/dataFormatter';

const EditRecipesPage = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const initVals = {

    'title': '',

    description: '',

    cuisine_type: '',

    dietary_needs: '',

  }
  const [initialValues, setInitialValues] = useState(initVals)

  const { recipes } = useAppSelector((state) => state.recipes)

  const { id } = router.query

  useEffect(() => {
    dispatch(fetch({ id: id }))
  }, [id])

  useEffect(() => {
    if (typeof recipes === 'object') {
      setInitialValues(recipes)
    }
  }, [recipes])

  useEffect(() => {
      if (typeof recipes === 'object') {
          const newInitialVal = {...initVals};
          Object.keys(initVals).forEach(el => newInitialVal[el] = (recipes)[el])
          setInitialValues(newInitialVal);
      }
  }, [recipes])

  const handleSubmit = async (data) => {
    await dispatch(update({ id: id, data }))
    await router.push('/recipes/recipes-list')
  }

  return (
    <>
      <Head>
        <title>{getPageTitle('Edit recipes')}</title>
      </Head>
      <SectionMain>
        <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title={'Edit recipes'} main>
        {''}
        </SectionTitleLineWithButton>
        <CardBox>
          <Formik
            enableReinitialize
            initialValues={initialValues}
            onSubmit={(values) => handleSubmit(values)}
          >
            <Form>

    <FormField
        label="Title"
    >
        <Field
            name="title"
            placeholder="Title"
        />
    </FormField>

    <FormField label='Description' hasTextareaHeight>
        <Field
            name='description'
            id='description'
            component={RichTextField}
        ></Field>
    </FormField>

    <FormField label="CuisineType" labelFor="cuisine_type">
        <Field name="cuisine_type" id="cuisine_type" component="select">

            <option value="Italian">Italian</option>

            <option value="Indian">Indian</option>

            <option value="Chinese">Chinese</option>

            <option value="Mexican">Mexican</option>

            <option value="American">American</option>

        </Field>
    </FormField>

    <FormField label="DietaryNeeds" labelFor="dietary_needs">
        <Field name="dietary_needs" id="dietary_needs" component="select">

            <option value="Gluten-Free">Gluten-Free</option>

            <option value="Vegan">Vegan</option>

            <option value="Vegetarian">Vegetarian</option>

            <option value="Keto">Keto</option>

        </Field>
    </FormField>

              <BaseDivider />
              <BaseButtons>
                <BaseButton type="submit" color="info" label="Submit" />
                <BaseButton type="reset" color="info" outline label="Reset" />
                <BaseButton type='reset' color='danger' outline label='Cancel' onClick={() => router.push('/recipes/recipes-list')}/>
              </BaseButtons>
            </Form>
          </Formik>
        </CardBox>
      </SectionMain>
    </>
  )
}

EditRecipesPage.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated>
          {page}
      </LayoutAuthenticated>
  )
}

export default EditRecipesPage

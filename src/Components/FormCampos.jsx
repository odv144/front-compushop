import PropTypes from 'prop-types';
import {
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
} from "@chakra-ui/react";
import { Field } from "formik";

export const FormCampos = ({label,placeholder,fieldName}) => {
  return (
    <Field name={fieldName}>
      {({ field, form }) => (
        <FormControl isInvalid={form.errors[fieldName] && form.touched[fieldName]}>
          <FormLabel htmlFor={fieldName}>{label}</FormLabel>
          <Input
            {...field}
           // id={fieldName}
            placeholder={placeholder}
            focusBorderColor="rgba(0,0,0,0.04)"
          />
          <FormErrorMessage>{form.errors[fieldName]}</FormErrorMessage>
        </FormControl>
      )}
    </Field>
  );
};

FormCampos.propTypes = {
  label: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  fieldName: PropTypes.string.isRequired,
};

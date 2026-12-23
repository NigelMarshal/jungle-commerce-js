import React from 'react'
import { Grid, TextField } from '@material-ui/core';
import { Controller, useFormContext } from 'react-hook-form';

function FormInputField({ name, label, required, type, value }) {
    const { control } = useFormContext();
    //Using react hooks form to quickly spin out custom text fields
    return (
        <Grid item xs={12} sm={6}>
            <Controller
                defaultValue={value}
                control={control}
                name={name}
                render={({ field: { ref, ...field } }) => (
                    <TextField
                        {...field}
                        inputRef={ref}
                        fullWidth
                        label={label}
                        required={required}
                        type={type}
                    />
                )}
            />
        </Grid>
    );
}


export default FormInputField;

import { validationResult } from 'express-validator';

export const handleValidationRules = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            status: errors,
            message: 'Error de Validacion',
            errors: errors.array().map(err => ({ 
                field: err.param, 
                message: err.msg }))
        });

    }
    next();
};
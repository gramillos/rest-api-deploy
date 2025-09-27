const z = require('zod')

const movieSchema = z.object({
    title: z.string({
        invalid_type_error: 'Movie title must be a string',
        required_error: 'Movie title is required.'
      }),
    year: z.number().int().min(1900).max(2024),
    director: z.string(),
    duration: z.number().positive(),
    rate: z.number().positive().max(10),
    poster: z.url({
        message:'poster must be a valid URL'
    })
})

function validateMovie(object){
    return movieSchema.safeParse(object)
}

function validateParcialMovie(object){
    return movieSchema.partial().safeParse(object)
}

module.exports = {
    validateMovie,
    validateParcialMovie
}
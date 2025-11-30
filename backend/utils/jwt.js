import jwt from 'jsonwebtoken'

export const generateRefreshToken = (user) => {
    return jwt.sign(
        { id: user._id },
        process.env.JWT_REFRESH_SECERET,
        { expiresIn: process.env.JWT_REFRESH_EXPIRES }
    )
}
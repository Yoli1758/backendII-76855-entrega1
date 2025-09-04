import passport from 'passport'
import { config } from '../db/config.js'
import { Strategy as LocalStrategy } from 'passport-local'
import { Strategy as JwtStrategy } from 'passport-jwt'
import { User } from '../../models/user.model.js'
import { Cart } from '../../models/car.model.js'
import { comparePassword, hashPassword } from '../../utils/crypto.js'





export function initPassport() {


    passport.use(config.passport.register, new LocalStrategy(
        { usernameField: "email", passReqToCallback: true },
        async (req, email, password, done) => {
            try {
                const { first_name, last_name, age } = req.body;
                if (!first_name || !last_name || !email || !password) {
                    return done(null, false, { message: "All data is required" });
                }

                const exist = await User.findOne({ email });
                if (exist) {
                    return done(null, false, { message: "Email already registered...!!" })
                }


                const cart = await Cart.create({ products: [] });
                const newUser = await User.create({
                    first_name,
                    last_name,
                    email,
                    age,
                    password: hashPassword(password),
                    cart: cart._id,
                    role: 'user'
                });
                return done(null, newUser);
            } catch (err) { return done(err); }
        }
    ));


    passport.use("login", new LocalStrategy(
        { usernameField: "email", passwordField: "password", session: false },
        async (email, password, done) => {
            try {
                const user = await User.findOne({ email }).populate('cart');
                if (!user || !user.password) {
                    return done(null, false, { message: "invalid credentials" });
                }
                const ok = comparePassword(password, user.password)

                if (!ok) {
                    return done(null, false, { message: "invalid credentials" });
                }
              
                return done(null, {
                    _id: user._id,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                    age: user.age,
                    role: user.role,
                    cart: user.cart

                });
            } catch (err) { return done(err); }
        }
    ));

    function cookieExtractor(req) {
        if (req && req.cookies && req.cookies.access_token) {
            return req.cookies.access_token;
        }
        return null;
    }
    passport.use("jwt", new JwtStrategy(
        {
            jwtFromRequest: cookieExtractor,
            secretOrKey: config.jwt.secret
        },


        async (payload, done) => {
            try {
                const user = await User.findById(payload.sub).populate('cart').lean();

                if (!user) return done(null, false, { message: "user not found" });
                return done(null, { _id: user._id, first_name: user.first_name, email: user.email, role: user.role, cart: user.cart });
            } catch (err) {
                return done(err, false)
            }
        }
    ))


    passport.use("current", new JwtStrategy(
        {
            jwtFromRequest: cookieExtractor,
            secretOrKey: config.jwt.secret
        },
        async (payload, done) => {
            try {
                const user = await User.findById(payload.sub).lean();
                if (!user) return done(null, false, { message: "User not found" });
                return done(null, user);
            } catch (err) {
                return done(err, false);
            }
        }
    ));


}
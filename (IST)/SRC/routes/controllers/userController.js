const service = require('../services/userService');

exports.register = async (req, res, next) => {
  try {
    await service.register(req.body.name, req.body.email, req.body.password);
    res.status(201).json({ message: "Usuário criado" });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const token = await service.login(req.body.email, req.body.password);
    res.json({ token });
  } catch (err) {
    next(err);
  }
};

exports.profile = async (req, res, next) => {
  try {
    const user = await service.getProfile(req.user.id);
    res.json(user);
  } catch (err) {
    next(err);
  }
};

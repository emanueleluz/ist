const repo = require('../repositories/userRepository');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (name, email, password) => {
  const [exists] = await repo.findByEmail(email);
  if (exists.length) throw new Error("Email já existe");

  const hash = await bcrypt.hash(password, 10);
  await repo.createUser(name, email, hash);
};

exports.login = async (email, password) => {
  const [user] = await repo.findByEmail(email);
  if (!user.length) throw new Error("Usuário não encontrado");

  const valid = await bcrypt.compare(password, user[0].password);
  if (!valid) throw new Error("Senha inválida");

  return jwt.sign({ id: user[0].id }, process.env.JWT_SECRET);
};

exports.getProfile = async (id) => {
  const [user] = await repo.findById(id);
  return user[0];
};
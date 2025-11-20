const db = require("../models");
const Tutorial = db.tutorials;
const Op = db.Sequelize.Op;

// Crear un nuevo Tutorial
exports.create = (req, res) => {
if (!req.body.title) {
res.status(400).send({
message: "El contenido no puede estar vacío."
});
return;
}

const tutorial = {
title: req.body.title,
description: req.body.description,
published: req.body.published ? req.body.published : false
};

Tutorial.create(tutorial)
.then(data => {
res.send(data);
})
.catch(err => {
res.status(500).send({
message:
err.message || "Ocurrió un error al crear el tutorial."
});
});
};

// Obtener todos los tutoriales (con filtro opcional)
exports.findAll = (req, res) => {
const title = req.query.title;
var condition = title ? { title: { [Op.like]: `%${title}%` } } : null;

Tutorial.findAll({ where: condition })
.then(data => {
res.send(data);
})
.catch(err => {
res.status(500).send({
message:
err.message || "Ocurrió un error al obtener los tutoriales."
});
});
};

// Obtener un tutorial por id
exports.findOne = (req, res) => {
const id = req.params.id;

Tutorial.findByPk(id)
.then(data => {
if (data) {
res.send(data);
} else {
res.status(404).send({
message: `No se encontró el tutorial con id=${id}.`
});
}
})
.catch(err => {
res.status(500).send({
message: "Error al obtener el tutorial con id=" + id
});
});
};

// Actualizar un tutorial por id
exports.update = (req, res) => {
const id = req.params.id;

Tutorial.update(req.body, {
where: { id: id }
})
.then(num => {
if (num == 1) {
res.send({
message: "Tutorial actualizado correctamente."
});
} else {
res.send({
message: `No se pudo actualizar el tutorial con id=${id}.`
});
}
})
.catch(err => {
res.status(500).send({
message: "Error actualizando el tutorial con id=" + id
});
});
};

// Eliminar un tutorial por id
exports.delete = (req, res) => {
const id = req.params.id;

Tutorial.destroy({
where: { id: id }
})
.then(num => {
if (num == 1) {
res.send({
message: "Tutorial eliminado correctamente."
});
} else {
res.send({
message: `No se encontró el tutorial con id=${id}.`
});
}
})
.catch(err => {
res.status(500).send({
message: "No se pudo eliminar el tutorial con id=" + id
});
});
};

// Eliminar todos
exports.deleteAll = (req, res) => {
Tutorial.destroy({
where: {},
truncate: false
})
.then(nums => {
res.send({
message: `${nums} tutorial(es) fueron eliminados correctamente.`
});
})
.catch(err => {
res.status(500).send({
message: "Ocurrió un error al eliminar todos los tutoriales."
});
});
};

// Buscar solo publicados
exports.findAllPublished = (req, res) => {
Tutorial.findAll({ where: { published: true } })
.then(data => {
res.send(data);
})
.catch(err => {
res.status(500).send({
message:
err.message || "Error al obtener los tutoriales publicados."
});
});
};

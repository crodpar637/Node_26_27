// Import the service layer for handling component-related operations
const componenteService = require("../services/componenteService");
const { logMensaje } = require("../utils/logger");
const { idValido, validarComponente } = require("../utils/validacion");

class ComponenteController {
  // Handles retrieval of all components based on query parameters
  async getAllComponente(req, res) {
    try {
      const { listado, grafica } = req.query; // Extract query parameters to determine the type of response

      if (listado) {
        // Fetch a list of components if 'listado' is true
        const data = await componenteService.getAllComponenteListado();
        res.json({
          ok: true,
          datos: data,
          mensaje: "Listado de componentes recuperado",
        });
      } else if (grafica) {
        // Fetch data for graphical representation if 'grafica' is true
        const data = await componenteService.getAllComponenteGrafica();
        res.json({
          ok: true,
          datos: data,
          mensaje: "Datos para gráfica de componentes recuperado",
        });
      } else {
        // Fetch all components if no specific parameter is provided
        const data = await componenteService.getAllComponente();
        res.json({
          ok: true,
          datos: data,
          mensaje: "Datos de componentes recuperados",
        });
      }
    } catch (err) {
      // Handle errors during the service call
      res
        .status(500)
        .json({
          ok: false,
          datos: null,
          mensaje: `Error al recuperar los datos: ${req.originalUrl}`,
        });
    }
  }

  // Handles retrieval of a single component by its ID
  async getComponenteById(req, res) {
    try {
      const { relations } = req.query; // Determine if related data should be fetched
      const componenteId = req.params.id; // Extract component ID from the request URL
      if (!idValido(componenteId)) {
        return res
          .status(400)
          .json({
            ok: false,
            datos: null,
            mensaje: "El id del componente debe ser un entero positivo",
          });
      }

      if (relations) {
        // Fetch component with related data if 'relations' is true
        const componente =
          await componenteService.getComponenteByIdRelations(componenteId);
        if (!componente) {
          // Handle case where the component is not found
          res
            .status(404)
            .json({
              ok: false,
              datos: null,
              mensaje: `Componente no encontrado: ${componenteId}`,
            });
        } else {
          res.json({
            ok: true,
            datos: componente,
            mensaje: "Componente recuperado",
          });
        }
      } else {
        // Fetch only the component without related data
        const componente =
          await componenteService.getComponenteById(componenteId);
        if (!componente) {
          // Handle case where the component is not found
          res
            .status(404)
            .json({
              ok: false,
              datos: null,
              mensaje: `Componente no encontrado: ${componenteId}`,
            });
        } else {
          res.json({
            ok: true,
            datos: componente,
            mensaje: "Componente recuperado",
          });
        }
      }
    } catch (err) {
      // Handle errors during the service call
      res
        .status(500)
        .json({
          ok: false,
          datos: null,
          mensaje: `Error al recuperar los datos: ${req.originalUrl}`,
        });
    }
  }

  // Handles creation of a new component
  async createComponente(req, res) {
    try {
      const componenteData = req.body; // Extract the component data from the request body
      const error = validarComponente(componenteData);
      if (error) {
        return res.status(400).json({ ok: false, datos: null, mensaje: error });
      }
      const result = await componenteService.createComponente(componenteData); // Call service to create the component
      res
        .status(201)
        .json({
          ok: true,
          datos: { insertId: result.insertId },
          mensaje: "Componente dado de alta",
        });
    } catch (err) {
      // Handle errors during the creation process
      res
        .status(500)
        .json({
          ok: false,
          datos: null,
          mensaje: `Error al insertar el componente: ${req.originalUrl}`,
        });
    }
  }

  // Handles updating of a component by its ID (implementation pending)
  async updateComponente(req, res) {
    if (!idValido(req.params.id)) {
      return res
        .status(400)
        .json({
          ok: false,
          datos: null,
          mensaje: "El id del componente debe ser un entero positivo",
        });
    }
    const error = validarComponente(req.body);
    if (error) {
      return res.status(400).json({ ok: false, datos: null, mensaje: error });
    }
    res
      .status(501)
      .json({
        ok: false,
        datos: null,
        mensaje: "Actualización de componentes no implementada",
      });
  }

  // Handles deletion of a component by its ID
  async deleteComponente(req, res) {
    try {
      const componenteId = req.params.id; // Extract component ID from the request URL
      if (!idValido(componenteId)) {
        return res
          .status(400)
          .json({
            ok: false,
            datos: null,
            mensaje: "El id del componente debe ser un entero positivo",
          });
      }
      const numFilas = await componenteService.deleteComponente(componenteId);
      if (numFilas === 0) {
        return res
          .status(404)
          .json({
            ok: false,
            datos: null,
            mensaje: `Componente no encontrado: ${componenteId}`,
          });
      }
      res.status(204).end();
    } catch (err) {
      // Handle errors during the deletion process
      res
        .status(500)
        .json({
          ok: false,
          datos: null,
          mensaje: "Error interno del servidor",
        });
    }
  }
}

module.exports = new ComponenteController();

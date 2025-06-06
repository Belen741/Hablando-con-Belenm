import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertResponseSchema, insertTopicResponseSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Guardar respuesta del estudiante
  app.post("/api/responses", async (req, res) => {
    try {
      const validatedData = insertResponseSchema.parse(req.body);
      const response = await storage.createResponse(validatedData);
      res.json(response);
    } catch (error) {
      console.error("Error saving response:", error);
      res.status(400).json({ error: "Invalid response data" });
    }
  });

  // Obtener todas las respuestas para la maestra
  app.get("/api/responses", async (req, res) => {
    try {
      const responses = await storage.getAllResponses();
      res.json(responses);
    } catch (error) {
      console.error("Error fetching responses:", error);
      res.status(500).json({ error: "Failed to fetch responses" });
    }
  });

  // Eliminar respuesta específica
  app.delete("/api/responses/:id", async (req, res) => {
    try {
      const responseId = parseInt(req.params.id);
      
      if (isNaN(responseId)) {
        return res.status(400).json({ error: "Invalid response ID" });
      }

      const deleted = await storage.deleteResponse(responseId);
      
      if (deleted) {
        res.json({ success: true, message: "Response deleted successfully" });
      } else {
        res.status(404).json({ error: "Response not found" });
      }
    } catch (error) {
      console.error("Error deleting response:", error);
      res.status(500).json({ error: "Failed to delete response" });
    }
  });

  // Guardar respuesta de tema
  app.post("/api/topic-responses", async (req, res) => {
    try {
      const validatedData = insertTopicResponseSchema.parse(req.body);
      const response = await storage.createTopicResponse(validatedData);
      res.json(response);
    } catch (error) {
      console.error("Error saving topic response:", error);
      res.status(400).json({ error: "Invalid topic response data" });
    }
  });

  // Obtener todas las respuestas de temas
  app.get("/api/topic-responses", async (req, res) => {
    try {
      const responses = await storage.getAllTopicResponses();
      res.json(responses);
    } catch (error) {
      console.error("Error fetching topic responses:", error);
      res.status(500).json({ error: "Failed to fetch topic responses" });
    }
  });

  // Eliminar respuesta de tema específica
  app.delete("/api/topic-responses/:id", async (req, res) => {
    try {
      const responseId = parseInt(req.params.id);
      
      if (isNaN(responseId)) {
        return res.status(400).json({ error: "Invalid topic response ID" });
      }

      const deleted = await storage.deleteTopicResponse(responseId);
      
      if (deleted) {
        res.json({ success: true, message: "Topic response deleted successfully" });
      } else {
        res.status(404).json({ error: "Topic response not found" });
      }
    } catch (error) {
      console.error("Error deleting topic response:", error);
      res.status(500).json({ error: "Failed to delete topic response" });
    }
  });

  // Obtener respuestas por estudiante
  app.get("/api/responses/:studentName", async (req, res) => {
    try {
      const { studentName } = req.params;
      const responses = await storage.getResponsesByStudent(studentName);
      res.json(responses);
    } catch (error) {
      console.error("Error fetching student responses:", error);
      res.status(500).json({ error: "Failed to fetch student responses" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

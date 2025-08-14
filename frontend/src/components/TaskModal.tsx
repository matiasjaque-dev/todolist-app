import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store/store";
import { createTask, updateTask } from "../store/taskSlice";
import { getTags } from "../services/task.services";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  X,
  Plus,
  Calendar,
  Tag as TagIcon,
  FileText,
  Type,
} from "lucide-react";
import toast from "react-hot-toast";

interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  tags: string[];
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task?: Task | null;
  isCreating: boolean;
}

// Validación con Yup
const validationSchema = Yup.object({
  title: Yup.string()
    .required("El título es obligatorio")
    .max(255, "El título no puede exceder 255 caracteres"),
  description: Yup.string().required("La descripción es obligatoria"),
  completed: Yup.boolean(),
  tags: Yup.array().of(Yup.string()),
  dueDate: Yup.date()
    .required("La fecha límite es obligatoria")
    .min(new Date(), "La fecha límite no puede ser en el pasado"),
});

export default function TaskModal({
  isOpen,
  onClose,
  task,
  isCreating,
}: TaskModalProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [availableTags, setAvailableTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchAvailableTags();
    }
  }, [isOpen]);

  const fetchAvailableTags = async () => {
    try {
      const response = await getTags();
      setAvailableTags(response.data);
    } catch (error) {
      console.error("Error al cargar etiquetas:", error);
    }
  };

  const initialValues = {
    title: task?.title || "",
    description: task?.description || "",
    completed: task?.completed || false,
    tags: task?.tags || [],
    dueDate: task ? new Date(task.dueDate).toISOString().split("T")[0] : "",
  };

  const handleSubmit = async (values: typeof initialValues) => {
    setIsSubmitting(true);
    try {
      const taskData: any = {
        ...values,
        dueDate: new Date(values.dueDate).toISOString(),
      };

      if (isCreating) {
        await dispatch(createTask(taskData)).unwrap();
        toast.success("Tarea creada exitosamente");
      } else {
        await dispatch(
          updateTask({
            id: task!.id.toString(),
            task: taskData,
          })
        ).unwrap();
        toast.success("Tarea actualizada exitosamente");
      }

      onClose();
    } catch (error) {
      console.error("Error al guardar tarea:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const addNewTag = (values: any, setFieldValue: any) => {
    if (newTag.trim() && !values.tags.includes(newTag.trim())) {
      const updatedTags = [...values.tags, newTag.trim()];
      setFieldValue("tags", updatedTags);
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string, values: any, setFieldValue: any) => {
    const updatedTags = values.tags.filter(
      (tag: string) => tag !== tagToRemove
    );
    setFieldValue("tags", updatedTags);
  };

  const addExistingTag = (tag: string, values: any, setFieldValue: any) => {
    if (!values.tags.includes(tag)) {
      const updatedTags = [...values.tags, tag];
      setFieldValue("tags", updatedTags);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {isCreating ? "Crear Nueva Tarea" : "Editar Tarea"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, setFieldValue, errors, touched }) => (
            <Form className="p-6 space-y-6">
              {/* Título */}
              <div>
                <label
                  htmlFor="title"
                  className="flex items-center text-sm font-medium text-gray-700 mb-2"
                >
                  <Type className="w-4 h-4 mr-2" />
                  Título
                </label>
                <Field
                  id="title"
                  name="title"
                  type="text"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.title && touched.title
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="Ingresa el título de la tarea..."
                />
                <ErrorMessage
                  name="title"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Descripción */}
              <div>
                <label
                  htmlFor="description"
                  className="flex items-center text-sm font-medium text-gray-700 mb-2"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Descripción
                </label>
                <Field
                  id="description"
                  name="description"
                  as="textarea"
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.description && touched.description
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="Describe los detalles de la tarea..."
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Fecha Límite */}
              <div>
                <label
                  htmlFor="dueDate"
                  className="flex items-center text-sm font-medium text-gray-700 mb-2"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Fecha Límite
                </label>
                <Field
                  id="dueDate"
                  name="dueDate"
                  type="date"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.dueDate && touched.dueDate
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <ErrorMessage
                  name="dueDate"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Estado */}
              <div>
                <label
                  htmlFor="completed"
                  className="flex items-center space-x-2"
                >
                  <Field
                    id="completed"
                    name="completed"
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Marcar como completada
                  </span>
                </label>
              </div>

              {/* Etiquetas */}
              <div>
                <label
                  htmlFor="newTag"
                  className="flex items-center text-sm font-medium text-gray-700 mb-2"
                >
                  <TagIcon className="w-4 h-4 mr-2" />
                  Etiquetas
                </label>

                {/* Etiquetas seleccionadas */}
                {values.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3 p-2 bg-gray-50 rounded-lg">
                    {values.tags.map((tag: string, index: number) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag, values, setFieldValue)}
                          className="ml-1.5 text-blue-600 hover:text-blue-800"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {/* Agregar nueva etiqueta */}
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nueva etiqueta..."
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addNewTag(values, setFieldValue);
                      }
                    }}
                  />
                  <button
                    type="button"
                    aria-label="Agregar etiqueta"
                    onClick={() => addNewTag(values, setFieldValue)}
                    className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Etiquetas existentes */}
                {availableTags.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-500 mb-2">
                      Etiquetas existentes (click para agregar):
                    </p>
                    <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
                      {availableTags
                        .filter((tag) => !values.tags.includes(tag))
                        .map((tag, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() =>
                              addExistingTag(tag, values, setFieldValue)
                            }
                            className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors"
                          >
                            <Plus className="w-3 h-3 mr-1" />
                            {tag}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Botones */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  disabled={isSubmitting}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors flex items-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Guardando...
                    </>
                  ) : isCreating ? (
                    "Crear Tarea"
                  ) : (
                    "Actualizar Tarea"
                  )}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

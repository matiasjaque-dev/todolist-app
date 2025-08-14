// Filters.tsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/store";
import { updateFilters, clearFilters, FilterState } from "../store/taskSlice";
import {
  Search,
  Filter,
  X,
  CheckCircle,
  Tag as TagIcon,
  Calendar,
  ArrowUpDown,
} from "lucide-react";
import { getTags } from "../services/task.services";

export default function Filters() {
  const dispatch = useDispatch<AppDispatch>();
  const { filters } = useSelector((state: RootState) => state.tasks);

  const [isExpanded, setIsExpanded] = useState(true);
  const [availableTags, setAvailableTags] = useState<string[]>([]);

  useEffect(() => {
    fetchAvailableTags();
  }, []);

  const fetchAvailableTags = async () => {
    try {
      const response = await getTags();
      setAvailableTags(response.data);
    } catch (error) {
      console.error("Error al cargar etiquetas:", error);
    }
  };

  const updateFilter = (key: keyof FilterState, value: string) => {
    dispatch(updateFilters({ [key]: value }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.search) count++;
    if (filters.completed !== "all") count++;
    if (filters.tag) count++;
    if (filters.dateRange !== "all") count++;
    return count;
  };

  const activeFiltersCount = getActiveFiltersCount();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header siempre visible */}
      <div className="px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Barra de búsqueda */}
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Buscar tareas..."
            />
          </div>

          {/* Controles de filtro */}
          <div className="flex items-center gap-2">
            {/* Filtros rápidos - Solo en desktop */}
            <div className="hidden sm:flex items-center gap-2">
              <select
                value={filters.completed}
                onChange={(e) => updateFilter("completed", e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              >
                <option value="all">Todas</option>
                <option value="false">Pendientes</option>
                <option value="true">Completadas</option>
              </select>

              {availableTags.length > 0 && (
                <select
                  value={filters.tag}
                  onChange={(e) => updateFilter("tag", e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="">Todas las etiquetas</option>
                  {availableTags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Botón de filtros avanzados */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`flex items-center gap-2 px-3 py-2 border rounded-lg transition-colors text-sm ${
                isExpanded || activeFiltersCount > 0
                  ? "bg-blue-50 border-blue-300 text-blue-700"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Filter className="w-4 h-4" />
              Filtros
              {activeFiltersCount > 0 && (
                <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Botón limpiar filtros */}
            {activeFiltersCount > 0 && (
              <button
                onClick={handleClearFilters}
                className="flex items-center gap-1 px-2 py-2 text-gray-500 hover:text-gray-700 transition-colors text-sm"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Limpiar</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Panel de filtros expandidos */}
      {isExpanded && (
        <div className="border-t border-gray-200 px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Estado - Móvil */}
            <div className="sm:hidden">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <CheckCircle className="w-4 h-4 inline mr-1" />
                Estado
              </label>
              <select
                value={filters.completed}
                onChange={(e) => updateFilter("completed", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Todas las tareas</option>
                <option value="false">Solo pendientes</option>
                <option value="true">Solo completadas</option>
              </select>
            </div>

            {/* Etiquetas - Móvil */}
            {availableTags.length > 0 && (
              <div className="sm:hidden">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TagIcon className="w-4 h-4 inline mr-1" />
                  Etiquetas
                </label>
                <select
                  value={filters.tag}
                  onChange={(e) => updateFilter("tag", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Todas las etiquetas</option>
                  {availableTags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Rango de fechas */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Fecha límite
              </label>
              <select
                value={filters.dateRange}
                onChange={(e) => updateFilter("dateRange", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-blue-500 focus:border-transparent"
              >
                <option value="all">Todas las fechas</option>
                <option value="overdue">Vencidas</option>
                <option value="today">Hoy</option>
                <option value="week">Esta semana</option>
                <option value="month">Este mes</option>
              </select>
            </div>

            {/* Ordenamiento */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <ArrowUpDown className="w-4 h-4 inline mr-1" />
                Ordenar por
              </label>
              <div className="flex gap-2">
                <select
                  value={filters.sortBy}
                  onChange={(e) => updateFilter("sortBy", e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="createdAt">Fecha creación</option>
                  <option value="dueDate">Fecha límite</option>
                  <option value="title">Título</option>
                </select>
                <button
                  onClick={() =>
                    updateFilter(
                      "sortOrder",
                      filters.sortOrder === "asc" ? "desc" : "asc"
                    )
                  }
                  className={`px-3 py-2 border rounded-lg transition-colors ${
                    filters.sortOrder === "desc"
                      ? "bg-blue-50 border-blue-300 text-blue-700"
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                  title={
                    filters.sortOrder === "desc" ? "Descendente" : "Ascendente"
                  }
                >
                  <ArrowUpDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Etiquetas como chips */}
          {availableTags.length > 8 && (
            <div className="mt-4 hidden lg:block">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filtrar por etiqueta:
              </label>
              <div className="flex flex-wrap gap-1">
                <button
                  onClick={() => updateFilter("tag", "")}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    !filters.tag
                      ? "bg-blue-100 text-blue-800 border border-blue-300"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Todas
                </button>
                {availableTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() =>
                      updateFilter("tag", tag === filters.tag ? "" : tag)
                    }
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      filters.tag === tag
                        ? "bg-blue-100 text-blue-800 border border-blue-300"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Resumen de filtros activos */}
          {activeFiltersCount > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-700">
                    {activeFiltersCount} filtro
                    {activeFiltersCount > 1 ? "s" : ""} activo
                    {activeFiltersCount > 1 ? "s" : ""}
                  </span>
                </div>
                <button
                  onClick={handleClearFilters}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  Limpiar todos
                </button>
              </div>

              <div className="mt-2 flex flex-wrap gap-2">
                {filters.search && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white text-blue-800">
                    Búsqueda: "{filters.search}"
                    <button
                      onClick={() => updateFilter("search", "")}
                      className="ml-1.5 text-blue-600 hover:text-blue-800"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.completed !== "all" && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white text-blue-800">
                    Estado:{" "}
                    {filters.completed === "true"
                      ? "Completadas"
                      : "Pendientes"}
                    <button
                      onClick={() => updateFilter("completed", "all")}
                      className="ml-1.5 text-blue-600 hover:text-blue-800"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.tag && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white text-blue-800">
                    Etiqueta: {filters.tag}
                    <button
                      onClick={() => updateFilter("tag", "")}
                      className="ml-1.5 text-blue-600 hover:text-blue-800"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.dateRange !== "all" && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white text-blue-800">
                    Fecha: {filters.dateRange === "today" && "Hoy"}
                    {filters.dateRange === "week" && "Esta semana"}
                    {filters.dateRange === "month" && "Este mes"}
                    {filters.dateRange === "overdue" && "Vencidas"}
                    <button
                      onClick={() => updateFilter("dateRange", "all")}
                      className="ml-1.5 text-blue-600 hover:text-blue-800"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

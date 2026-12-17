
import { useState } from "react";
import { Check, Monitor, Moon, Sun, Type } from "lucide-react";

import {
  aplicarEscalaVisual,
  aplicarTemaVisual,
  obtenerEscalaVisual,
  obtenerTemaVisual,
  type EscalaVisual,
  type TemaVisual,
} from "../utils/preferencias";

const opcionesEscala: {
  valor: EscalaVisual;
  titulo: string;
  descripcion: string;
}[] = [
  {
    valor: "100",
    titulo: "Pequeño",
    descripcion: "Más contenido visible en pantalla",
  },
  {
    valor: "110",
    titulo: "Normal",
    descripcion: "Tamaño predeterminado",
  },
  {
    valor: "120",
    titulo: "Grande",
    descripcion: "Interfaz más cómoda de leer",
  },
];

function ConfiguracionPage() {
  const [escala, setEscala] = useState<EscalaVisual>(
    obtenerEscalaVisual
  );

  const [tema, setTema] = useState<TemaVisual>(
    obtenerTemaVisual
  );

  function cambiarEscala(nuevaEscala: EscalaVisual) {
    aplicarEscalaVisual(nuevaEscala);
    setEscala(nuevaEscala);
  }

  function cambiarTema(nuevoTema: TemaVisual) {
    aplicarTemaVisual(nuevoTema);
    setTema(nuevoTema);
  }

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <span className="page-eyebrow">Sistema</span>
          <h2>Configuración</h2>
          <p>Personalizá la apariencia de la aplicación.</p>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-heading">
          <div className="settings-section-icon">
            <Monitor size={21} />
          </div>

          <div>
            <h3>Apariencia</h3>
            <p>Adaptá la interfaz a tus preferencias.</p>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-card-icon">
              <Type size={19} />
            </div>

            <div>
              <h4>Tamaño del texto y la interfaz</h4>
              <p>
                La preferencia se guarda automáticamente en este equipo.
              </p>
            </div>
          </div>

          <div
            className="settings-scale-options"
            role="group"
            aria-label="Tamaño del texto y la interfaz"
          >
            {opcionesEscala.map((opcion) => {
              const seleccionada = escala === opcion.valor;

              return (
                <button
                  key={opcion.valor}
                  type="button"
                  className={`settings-scale-option ${
                    seleccionada ? "selected" : ""
                  }`}
                  aria-pressed={seleccionada}
                  onClick={() => cambiarEscala(opcion.valor)}
                >
                  <span className="settings-scale-preview">
                    <span
                      style={{
                        fontSize: `${Number(opcion.valor) / 100}em`,
                      }}
                    >
                      Aa
                    </span>
                  </span>

                  <span className="settings-scale-copy">
                    <strong>{opcion.titulo}</strong>
                    <small>{opcion.descripcion}</small>
                  </span>

                  {seleccionada && (
                    <Check
                      className="settings-scale-check"
                      size={18}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="settings-card settings-theme-card">
          <div className="settings-card-heading">
            <div className="settings-card-icon">
              {tema === "oscuro" ? (
                <Moon size={19} />
              ) : (
                <Sun size={19} />
              )}
            </div>

            <div>
              <h4>Tema de la aplicación</h4>
              <p>
                Elegí una apariencia clara u oscura. La preferencia se
                guarda en este equipo.
              </p>
            </div>
          </div>

          <div
            className="settings-theme-options"
            role="group"
            aria-label="Tema de la aplicación"
          >
            <button
              type="button"
              className={`settings-theme-option ${
                tema === "claro" ? "selected" : ""
              }`}
              aria-pressed={tema === "claro"}
              onClick={() => cambiarTema("claro")}
            >
              <Sun size={18} />

              <span>
                <strong>Claro</strong>
                <small>Interfaz luminosa</small>
              </span>

              {tema === "claro" && (
                <Check
                  size={18}
                  className="settings-scale-check"
                />
              )}
            </button>

            <button
              type="button"
              className={`settings-theme-option ${
                tema === "oscuro" ? "selected" : ""
              }`}
              aria-pressed={tema === "oscuro"}
              onClick={() => cambiarTema("oscuro")}
            >
              <Moon size={18} />

              <span>
                <strong>Oscuro</strong>
                <small>Menos brillo en pantalla</small>
              </span>

              {tema === "oscuro" && (
                <Check
                  size={18}
                  className="settings-scale-check"
                />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConfiguracionPage;

import React, { useEffect, useRef } from "react";

export default function Formulario({ form, handleChange, handleFocus, handleBlur, handleSubmit }) {
  return(
    <div className="form-container">
      <h2 className="form-title">Formulario de Pago</h2>
      <form onSubmit={handleSubmit}>
        <label className="form-label" htmlFor="nombre">
          Nombre completo
        </label>
        <input
          className="form-input"
          type="text"
          id="nombre"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required
        />

    <label className="form-label" htmlFor="dni">
          DNI
        </label>
        <input
          className="form-input"
          type="tel"
          id="dni"
          name="dni"
          value={form.dni}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          pattern="[0-9]{10}"
          required
        />    


        <label className="form-label" htmlFor="correo">
          Correo electrónico
        </label>
        <input
          className="form-input"
          type="email"
          id="correo"
          name="correo"
          value={form.correo}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required
        />

        <label className="form-label" htmlFor="telefono">
          Teléfono
        </label>
        <input
          className="form-input"
          type="tel"
          id="telefono"
          name="telefono"
          value={form.telefono}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          pattern="[0-9]{10}"
          required
        />

         <label className="form-label" htmlFor="placa">
          Placa del vehículo
        </label>
        <input
          className="form-input"
          type="text"
          id="placa"
          name="placa"
          value={form.placa}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required
        />
        

    <label className="form-label">Empresa del vehículo</label>
<div className="form-radio-group">
  {["Santander", "Acceso"].map((empresa) => (
    <label key={empresa}>
      <input
        type="radio"
        name="empresa"
        value={empresa}
        checked={form.empresa === empresa}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        required
      />
      {empresa}
    </label>
  ))}

  {/* Radio para opción Otros */}
  <label>
    <input
      type="radio"
      name="empresa"
      value="Otros"
      checked={form.empresa === "Otros"}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      required
    />
    Otros
  </label>
</div>

{/* Si selecciona "Otros", aparece el input */}
{form.empresa === "Otros" && (
  <div className="mt-2">
    <input id="empresaOtro"
    name="empresaOtro"
      type="text"
      className="form-input"
      placeholder="Especifique la empresa"
      value={form.empresaOtro || ""}
      onChange={(e) =>
        setForm({ ...form, empresaOtro: e.target.value })
      }
      onFocus={handleFocus}
      onBlur={handleBlur}
      required
    />
  </div>
)}


<label className="form-label" htmlFor="fecha">
  Fecha de subasta
</label>
<input
  className="form-input"
  type="date"
  id="fecha"
  name="fecha"
  value={form.fecha}
  onChange={handleChange}
  onFocus={handleFocus}
  onBlur={handleBlur}
  required
/>

        <label className="form-label" htmlFor="monto">
          Monto de la garantía
        </label>
        <input
          className="form-input"
          type="number"
          id="monto"
          name="monto"
          value={form.monto}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          min="1"
          required
        />

<label className="form-label" htmlFor="documento">
  Foto o PDF de voucher de pago
</label>
<input 
  className="form-input"
  type="file"
  id="documento"
  name="documento"
  onChange={(e) => {
    const file = e.target.files[0]; // primer archivo seleccionado
    setForm({ ...form, documento: file });
  }}
  onFocus={handleFocus}
  onBlur={handleBlur}
  required
/>


    <label className="form-label" htmlFor="cuenta">
          Numero de cuenta
        </label>
        <input
          className="form-input"
          type="tel"
          id="cuenta"
          name="cuenta"
          value={form.cuenta}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          pattern="[0-9]{10}"
          required
        />    
    

 <label className="form-label" htmlFor="comentarios">
          Comentarios
        </label>
        <input
          className="form-input"
          type="text"
          id="comentarios"
          name="comentarios"
          value={form.comentarios}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required
        />



<label className="form-label" htmlFor="documentoFacturacion">
        Documento de Facturación (RUC o DNI)
        </label>
        <input
          className="form-input"
          type="tel"
          id="documentoFacturacion"
          name="documentoFacturacion"
          value={form.documentoFacturacion}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          pattern="[0-9]{10}"
          required
        />



        <label className="form-label" htmlFor="nombreFacturacion">
          Nombre Completo / Razón Social
        </label>
        <input
          className="form-input"
          type="text"
          id="nombreFacturacion"
          name="nombreFacturacion"
          value={form.nombreFacturacion}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required
        />

        <button className="form-button" type="submit">
          Enviar
        </button>
      </form>
    </div>
  )
}

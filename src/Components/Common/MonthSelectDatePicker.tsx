import DateTimePicker from "react-flatpickr"
import monthSelectPlugin from "flatpickr/dist/plugins/monthSelect"

interface MonthPickerProps {
     mode?: "multiple" | "single" | "range"
     onChange: (selectedDates: Date[]) => void;
     placeholder?: string
     value?: Date[] | Date
}

export const MonthPicker = ({
     mode = "single",
     onChange,
     placeholder = new Date().toLocaleString("default", { month: "long", year: "numeric" }),
}: MonthPickerProps) => {
     return (
          <DateTimePicker
               className="form-control border-0 shadow"
               placeholder={placeholder}
               onClose={(selectedDates) => {
                    if (mode === "range") {
                         onChange(selectedDates);
                    }
               }}
               onChange={(selectedDates) => {
                    if (mode !== "range") {
                         onChange(selectedDates);
                    }
               }}
               options={{
                    wrap: true,
                    maxDate: "today",
                    mode: mode,
                    plugins: [
                         monthSelectPlugin({
                              shorthand: true,
                              dateFormat: "F Y",
                              altFormat: "F Y"
                         })
                    ]
               }}
          >
               <div className="input-group">
                    <input
                         type="text"
                         className="form-control border-0 shadow"
                         placeholder={placeholder}
                         data-input // 2. Tell Flatpickr this is the input
                    />
                    <span className="input-group-text bg-primary border-primary text-white" data-toggle>
                         <i className="ri-calendar-2-line"></i>
                    </span>
               </div>
          </DateTimePicker>
     )
}

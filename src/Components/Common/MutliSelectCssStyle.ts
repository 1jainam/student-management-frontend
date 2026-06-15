export const customStyles = {
     multiValue: (styles: any, { data }: any) => {
          return {
               ...styles,
               color: "#fff",
               backgroundColor: "var(--vz-primary)"
          };
     },
     multiValueLabel: (styles: any, { data }: any) => ({
          ...styles,
          color: "#fff"
     }),
     control: (base: any, state: any) => ({
          ...base,
          boxShadow: "var(--vz-primary)",
          borderColor: state.isFocused ? "var(--vz-primary)" : base.borderColor,
          ":hover": { borderColor: "var(--vz-primary)" }
     }),
}
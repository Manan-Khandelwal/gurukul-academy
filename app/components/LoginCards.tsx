export default function LoginCards() {
    return (
      <section className="grid md:grid-cols-4 gap-6 px-10 pb-20">
  
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h3 className="text-2xl font-bold">Parent Login</h3>
        </div>
  
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h3 className="text-2xl font-bold">Student Login</h3>
        </div>
  
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h3 className="text-2xl font-bold">Teacher Login</h3>
        </div>
  
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h3 className="text-2xl font-bold">Admin Login</h3>
        </div>
  
      </section>
    );
  }
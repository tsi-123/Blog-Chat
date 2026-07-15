
function BlogPost({ title, description, date, image }) {
  return (
     
   <div className="flex flex-column bg-white items-start shadow-md rounded-xl p-5 mb-6">
    <div className="w-full md:w-2/3">
       <h2 className="text-xl text-gray-600 font-bold mb-2">{title}</h2>
       <p className="text-gray-600 mb-2">{description}</p>
       <p className="text-sm text-gray-400">{date}</p>
     </div>
     <div className="md:w-1/3 w-full mb-4 md:mb-0 md:mr-6">
        <img src={image} alt={title} className="w-70 h-50 rounded-lg overflow-hidden  wmb-4" />
        
      </div>
   </div>
  );
}

export default BlogPost

export default{
    name: 'work',
    title: 'Our Work',
    type: 'document',
    fields: [
        {
            name: 'name',
            title:'Name',
            type:'string',
            validation: Rule => Rule.required()
        },
        {
            name: 'date',
            title:'Date',
            type:'string',
        },
        {
            name: 'company',
            title:'Company Name',
            type:'string',
        },
        {
            name:'description',
            title:'Description',
            type:'text',
            validation: Rule => Rule.required()
        },
        {
            name:'image',
            title:'Image',
            type:'image',
            options: {
                hotspot: true,
            },
            validation: Rule => Rule.required()
        },
        {
            name: 'problem',
            title:'problem',
            type:'text',
        },
        {
            name: 'body',
            title: 'Body',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Full portfolio content that appears on the detail page'
          }
    ],

};

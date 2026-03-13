import { Link } from "react-router"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../ui/breadcrumb"
import { Fragment } from "react/jsx-runtime"

interface Breadcrumb{
  label:string,
  to:string
}


interface Props{
  currentPage: string,
  breadcrumbs?: Breadcrumb[]
}

export const CustomBreadcrumbs = ({currentPage, breadcrumbs=[]}:Props) => {
  return (
    <Breadcrumb className="my-5">
      <BreadcrumbList>

        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link to="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>


        {
          breadcrumbs.map( b => (
            <Fragment key={b.label}>
              <BreadcrumbSeparator />

              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to={b.to}>{b.label}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </Fragment>
          ))
        }

        <BreadcrumbSeparator />

        <BreadcrumbItem className="text-black">
          <BreadcrumbLink>
            {currentPage}
          </BreadcrumbLink>
        </BreadcrumbItem>

      </BreadcrumbList>
    </Breadcrumb>
  )
}
